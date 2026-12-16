/**
 * Twistms Real Estate - Live Supabase Data Access & Submission API
 * Connects directly to Supabase Postgres (properties + inquiries) with
 * automatic fallback to local SITE_DATA if offline.
 */

const API = (() => {
  let _cache = null;
  let _fetchPromise = null;

  function getSbConfig() {
    return window.SUPABASE_CONFIG || null;
  }

  function inferLoc(city, society) {
    if (window.PK_LOCATIONS && typeof window.PK_LOCATIONS.inferLocation === "function") {
      return window.PK_LOCATIONS.inferLocation(city, society);
    }
    return { province: "", division: "", district: "", tehsil: "" };
  }

  function enrichItemLocation(item) {
    if (item.province && item.division && item.district && item.tehsil) return item;
    const inf = inferLoc(item.city, item.society);
    return Object.assign({}, item, {
      province: item.province || inf.province,
      division: item.division || inf.division,
      district: item.district || inf.district,
      tehsil: item.tehsil || inf.tehsil
    });
  }

  function mapDbRow(row) {
    const inf = inferLoc(row.city, row.society);
    return {
      id: row.code,
      title: row.title,
      slug: row.slug,
      purpose: row.purpose || "buy",
      type: row.type || "residential",
      categoryGroup: row.category_group || "plots",
      subtype: row.subtype || "residential-plots",
      province: row.province || inf.province,
      division: row.division || inf.division,
      district: row.district || inf.district,
      tehsil: row.tehsil || inf.tehsil,
      city: row.city || "",
      society: row.society || "",
      size: {
        value: Number(row.size_value) || 0,
        unit: row.size_unit || "marla",
        display: row.size_display || ""
      },
      price: {
        raw: Number(row.price_raw) || 0,
        formatted: row.price_formatted || ""
      },
      beds: row.beds != null ? Number(row.beds) : null,
      baths: row.baths != null ? Number(row.baths) : null,
      status: row.status || "available",
      tags: Array.isArray(row.tags) ? row.tags : [],
      installmentAvailable: !!row.installment_available,
      installmentDetails: row.installment_details || null,
      description: row.description || "",
      coordinates:
        row.lat != null && row.lng != null
          ? { lat: Number(row.lat), lng: Number(row.lng) }
          : null,
      images: Array.isArray(row.images) ? row.images : [],
      featured: !!row.featured
    };
  }

  async function fetchAllListings(forceRefresh = false) {
    if (_cache && !forceRefresh) return _cache;
    if (_fetchPromise && !forceRefresh) return _fetchPromise;

    const cfg = getSbConfig();
    if (!cfg || !cfg.url || !cfg.publishableKey || typeof fetch !== "function") {
      _cache = SITE_DATA.listings.map(enrichItemLocation);
      return _cache;
    }

    _fetchPromise = fetch(
      `${cfg.url}/rest/v1/properties?select=*&order=code.asc`,
      {
        headers: {
          apikey: cfg.publishableKey,
          Accept: "application/json"
        }
      }
    )
      .then(res => {
        if (!res.ok) throw new Error(`Supabase HTTP ${res.status}`);
        return res.json();
      })
      .then(rows => {
        if (Array.isArray(rows) && rows.length > 0) {
          _cache = rows.map(mapDbRow);
        } else {
          _cache = SITE_DATA.listings.map(enrichItemLocation);
        }
        return _cache;
      })
      .catch(() => {
        _cache = SITE_DATA.listings.map(enrichItemLocation);
        return _cache;
      })
      .finally(() => {
        _fetchPromise = null;
      });

    return _fetchPromise;
  }

  let _lastInquiryAt = 0;

  function cleanText(val, maxLen) {
    if (val == null) return null;
    const s = String(val).replace(/\s+/g, " ").trim();
    if (!s) return null;
    return s.length > maxLen ? s.slice(0, maxLen) : s;
  }

  function saveInquiryToSupabase(inquiryType, data) {
    const cfg = getSbConfig();
    if (!cfg || !cfg.url || !cfg.publishableKey || typeof fetch !== "function") return;
    if (!data || typeof data !== "object") return;

    // Anti-spam: ignore hidden honeypot fills or rapid-fire duplicate floods (< 4s)
    if (data._hp) return;
    const now = Date.now();
    if (now - _lastInquiryAt < 4000) return;
    _lastInquiryAt = now;

    const rawMessage =
      data.message ||
      data.details ||
      (inquiryType === "listing"
        ? `WhatsApp inquiry for ${data.id || ""}: ${data.title || ""}`
        : inquiryType === "financing"
          ? `Installment plan: ${data.total || ""} (${data.downPercent || ""}% down, ${data.months || ""} mos, ${data.monthly || ""}/mo)`
          : null);

    const payload = {
      inquiry_type: cleanText(inquiryType, 32) || "contact",
      name: cleanText(data.name, 120),
      phone: cleanText(data.phone, 40),
      province: cleanText(data.province, 80),
      division: cleanText(data.division, 100),
      district: cleanText(data.district, 80),
      tehsil: cleanText(data.tehsil, 80),
      city: cleanText(data.city, 80),
      society: cleanText(data.society, 160),
      property_code: cleanText(data.id, 32),
      property_type: cleanText(data.type, 80),
      size: cleanText(data.size, 80),
      price: cleanText(data.price || data.total, 80),
      message: cleanText(rawMessage, 2000)
    };

    try {
      fetch(`${cfg.url}/rest/v1/inquiries`, {
        method: "POST",
        keepalive: true,
        headers: {
          apikey: cfg.publishableKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (e) {}
  }

  const apiObj = {
    async getListings(filters = {}) {
      const all = await fetchAllListings();
      let results = [...all];

      if (filters.purpose && filters.purpose !== "all") {
        const p = filters.purpose.toLowerCase();
        results = results.filter(
          item => (item.purpose || "buy").toLowerCase() === p
        );
      }

      if (filters.province && filters.province !== "all") {
        const pv = filters.province.toLowerCase();
        results = results.filter(item => (item.province || "").toLowerCase() === pv);
      }

      if (filters.division && filters.division !== "all") {
        const dv = filters.division.toLowerCase();
        results = results.filter(item => (item.division || "").toLowerCase() === dv);
      }

      if (filters.district && filters.district !== "all") {
        const dt = filters.district.toLowerCase();
        results = results.filter(item => (item.district || "").toLowerCase() === dt);
      }

      if (filters.tehsil && filters.tehsil !== "all") {
        const th = filters.tehsil.toLowerCase();
        results = results.filter(item => (item.tehsil || "").toLowerCase() === th);
      }

      if (filters.city && filters.city !== "all") {
        results = results.filter(
          item => item.city.toLowerCase() === filters.city.toLowerCase()
        );
      }

      if (filters.subtype && filters.subtype !== "all") {
        const st = filters.subtype.toLowerCase();
        if (st === "all-homes") {
          results = results.filter(item => item.categoryGroup === "homes");
        } else if (st === "all-plots") {
          results = results.filter(item => item.categoryGroup === "plots");
        } else if (st === "all-commercial") {
          results = results.filter(item => item.categoryGroup === "commercial");
        } else {
          results = results.filter(item => (item.subtype || "").toLowerCase() === st);
        }
      } else if (filters.type && filters.type !== "all") {
        results = results.filter(
          item => item.type.toLowerCase() === filters.type.toLowerCase()
        );
      }

      if (filters.size && filters.size !== "any" && filters.size !== "all") {
        const sizeMinMarla = {
          "5-marla": 5,
          "10-marla": 10,
          "1-kanal": 20,
          "2-kanal": 40,
          "1-acre": 160
        };
        const reqMarla = sizeMinMarla[filters.size] || 0;
        if (reqMarla > 0) {
          const unitToMarla = { marla: 1, kanal: 20, acre: 160 };
          results = results.filter(item => {
            const factor = unitToMarla[(item.size && item.size.unit) || "marla"] || 1;
            const itemMarla = (Number(item.size && item.size.value) || 0) * factor;
            return itemMarla >= reqMarla;
          });
        }
      }

      if (filters.beds && filters.beds !== "any" && filters.beds !== "all") {
        const minBeds = Number(filters.beds);
        if (!isNaN(minBeds) && minBeds > 0) {
          results = results.filter(item => (Number(item.beds) || 0) >= minBeds);
        }
      }

      if (filters.status && filters.status !== "all") {
        results = results.filter(
          item => item.status.toLowerCase() === filters.status.toLowerCase()
        );
      }

      if (filters.maxPrice) {
        const max = Number(filters.maxPrice);
        if (!isNaN(max) && max > 0) {
          results = results.filter(item => item.price.raw <= max);
        }
      }

      if (filters.unit && filters.minSize) {
        const min = Number(filters.minSize);
        if (!isNaN(min) && min > 0) {
          results = results.filter(item => {
            if (item.size.unit === filters.unit) {
              return item.size.value >= min;
            }
            return true;
          });
        }
      }

      if (filters.search) {
        const q = filters.search.toLowerCase().trim();
        results = results.filter(
          item =>
            item.title.toLowerCase().includes(q) ||
            item.society.toLowerCase().includes(q) ||
            item.city.toLowerCase().includes(q) ||
            (item.province || "").toLowerCase().includes(q) ||
            (item.division || "").toLowerCase().includes(q) ||
            (item.district || "").toLowerCase().includes(q) ||
            (item.tehsil || "").toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q) ||
            (item.subtype || "").replace(/-/g, " ").includes(q) ||
            (item.categoryGroup || "").includes(q)
        );
      }

      if (filters.featuredOnly) {
        results = results.filter(item => item.featured === true);
      }

      return results;
    },

    async getListingById(id) {
      if (!id) return null;
      const all = await fetchAllListings();
      const item = all.find(
        l => l.id.toUpperCase() === id.toUpperCase()
      );
      return item || null;
    },

    findListingSync(id) {
      if (!id) return null;
      const pool = _cache || SITE_DATA.listings;
      return pool.find(l => l.id.toUpperCase() === id.toUpperCase()) || null;
    },

    async getFeaturedListings() {
      return this.getListings({ featuredOnly: true });
    },

    calculateInstallment(totalAmountPKR, downPaymentPercent, tenureMonths) {
      const total = Number(totalAmountPKR) || 0;
      const downPercent = Number(downPaymentPercent) || 25;
      const months = Number(tenureMonths) || 12;

      const downPayment = Math.round((total * downPercent) / 100);
      const balance = Math.max(0, total - downPayment);
      const monthlyInstallment = months > 0 ? Math.round(balance / months) : 0;

      return {
        totalFormatted: apiObj.formatPKR(total),
        downPaymentFormatted: apiObj.formatPKR(downPayment),
        balanceFormatted: apiObj.formatPKR(balance),
        monthlyFormatted: apiObj.formatPKR(monthlyInstallment),
        downPercent,
        months
      };
    },

    formatPKR(num) {
      if (!num || isNaN(num)) return "PKR 0";
      if (num >= 10000000) {
        const crore = (num / 10000000).toFixed(2);
        return `PKR ${parseFloat(crore)} crore`;
      }
      if (num >= 100000) {
        const lakh = (num / 100000).toFixed(2);
        return `PKR ${parseFloat(lakh)} lakh`;
      }
      return `PKR ${num.toLocaleString("en-PK")}`;
    },

    sendWhatsAppInquiry(inquiryType, data) {
      saveInquiryToSupabase(inquiryType, data);

      const phone = SITE_DATA.contact.whatsappRaw;
      let message = "";

      if (inquiryType === "listing") {
        message =
          `Hello Twistms Real Estate,\n\n` +
          `I am interested in this property listing:\n` +
          `• Code: ${data.id}\n` +
          `• Title: ${data.title}\n` +
          `• Price: ${data.price}\n` +
          `• Location: ${data.society}, ${data.city}\n` +
          `• Link: ${window.location.href}\n\n` +
          `Please share further details.`;
      } else if (inquiryType === "sell") {
        const regParts = [data.tehsil, data.district, data.division, data.province].filter(Boolean).join(", ");
        message =
          `Hello Twistms Real Estate,\n\n` +
          `I want to list my property:\n` +
          `• Name: ${data.name}\n` +
          `• Phone: ${data.phone}\n` +
          (regParts ? `• Region: ${regParts}\n` : "") +
          `• City: ${data.city}\n` +
          `• Society / Location: ${data.society}\n` +
          `• Property Type: ${data.type}\n` +
          `• Size: ${data.size}\n` +
          `• Price / Rent: ${data.price}\n` +
          `• Details: ${data.details || "None provided"}\n\n` +
          `Please contact me regarding this property.`;
      } else if (inquiryType === "contact") {
        const regParts = [data.tehsil, data.district, data.division, data.province].filter(Boolean).join(", ");
        message =
          `Hello Twistms Real Estate,\n\n` +
          `Inquiry from Website:\n` +
          `• Name: ${data.name}\n` +
          `• Phone: ${data.phone}\n` +
          (regParts ? `• Region: ${regParts}\n` : "") +
          `• City: ${data.city || "Not specified"}\n` +
          `• Message: ${data.message}\n\n` +
          `Thank you.`;
      } else if (inquiryType === "financing") {
        message =
          `Hello Twistms Real Estate,\n\n` +
          `I used your Installment Calculator:\n` +
          `• Estimated Property Value: ${data.total}\n` +
          `• Down Payment: ${data.downPayment} (${data.downPercent}%)\n` +
          `• Tenure: ${data.months} Months\n` +
          `• Estimated Monthly: ${data.monthly}\n\n` +
          `Do you have available properties matching this plan?`;
      }

      const encoded = encodeURIComponent(message);
      const targetUrl = `https://wa.me/${phone}?text=${encoded}`;
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  return Object.freeze(apiObj);
})();
