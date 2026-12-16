/**
 * Twistms Real Estate - Pakistan Administrative Location Hierarchy
 * Structure: Province -> Division -> District -> Tehsil
 * Shared single source of truth across Homepage Search, Listings Filter,
 * Sell Form, and Admin Dashboard.
 */
(function (global) {
  "use strict";

  const TREE = {
    "Punjab": {
      "Lahore Division": {
        "Lahore": ["Lahore City", "Lahore Cantt", "Model Town", "Shalimar", "Raiwind"],
        "Kasur": ["Kasur", "Chunian", "Kot Radha Kishan", "Pattoki"],
        "Nankana Sahib": ["Nankana Sahib", "Sangla Hill", "Shah Kot"],
        "Sheikhupura": ["Sheikhupura", "Ferozewala", "Muridke", "Safdarabad", "Sharakpur"]
      },
      "Rawalpindi Division": {
        "Rawalpindi": ["Rawalpindi", "Gujar Khan", "Kahuta", "Kallar Syedan", "Taxila"],
        "Murree": ["Murree", "Kotli Sattian"],
        "Attock": ["Attock", "Fateh Jang", "Hassan Abdal", "Hazro", "Jand", "Pindi Gheb"],
        "Chakwal": ["Chakwal", "Choa Saidan Shah", "Kallar Kahar"],
        "Talagang": ["Talagang", "Lawa"],
        "Jhelum": ["Jhelum", "Dina", "Pind Dadan Khan", "Sohawa"]
      },
      "Faisalabad Division": {
        "Faisalabad": ["Faisalabad City", "Faisalabad Saddar", "Chak Jhumra", "Jaranwala", "Sammundri", "Tandlianwala"],
        "Chiniot": ["Chiniot", "Bhawana", "Lalian"],
        "Jhang": ["Jhang", "Ahmadpur Sial", "Athara Hazari", "Shorkot"],
        "Toba Tek Singh": ["Toba Tek Singh", "Gojra", "Kamalia", "Pir Mahal"]
      },
      "Gujranwala Division": {
        "Gujranwala": ["Gujranwala City", "Gujranwala Saddar", "Kamoke", "Nowshera Virkan"],
        "Sialkot": ["Sialkot", "Daska", "Pasrur", "Sambrial"],
        "Narowal": ["Narowal", "Shakargarh", "Zafarwal"],
        "Wazirabad": ["Wazirabad", "Alipur Chatha"]
      },
      "Gujrat Division": {
        "Gujrat": ["Gujrat", "Kharian", "Sarai Alamgir", "Jalalpur Jattan", "Kunjah"],
        "Mandi Bahauddin": ["Mandi Bahauddin", "Malakwal", "Phalia"],
        "Hafizabad": ["Hafizabad", "Pindi Bhattian"]
      },
      "Sargodha Division": {
        "Sargodha": ["Sargodha", "Bhalwal", "Bhera", "Kot Momin", "Sahiwal", "Shahpur", "Sillanwali"],
        "Bhakkar": ["Bhakkar", "Darya Khan", "Kalur Kot", "Mankera"],
        "Khushab": ["Khushab", "Jauharabad", "Noorpur Thal", "Quaidabad"],
        "Mianwali": ["Mianwali", "Isa Khel", "Piplan"]
      },
      "Multan Division": {
        "Multan": ["Multan City", "Multan Saddar", "Jalalpur Pirwala", "Shujabad"],
        "Khanewal": ["Khanewal", "Jahanian", "Kabirwala", "Mian Channu"],
        "Lodhran": ["Lodhran", "Dunyapur", "Kahror Pacca"],
        "Vehari": ["Vehari", "Burewala", "Mailsi"]
      },
      "Bahawalpur Division": {
        "Bahawalpur": ["Bahawalpur City", "Bahawalpur Saddar", "Ahmadpur East", "Hasilpur", "Khairpur Tamewali", "Yazman"],
        "Bahawalnagar": ["Bahawalnagar", "Chishtian", "Fort Abbas", "Haroonabad", "Minchinabad"],
        "Rahim Yar Khan": ["Rahim Yar Khan", "Khanpur", "Liaquatpur", "Sadiqabad"]
      },
      "Dera Ghazi Khan Division": {
        "Dera Ghazi Khan": ["Dera Ghazi Khan", "Kot Chutta", "De-Excluded Area DG Khan"],
        "Taunsa": ["Taunsa", "Koh-e-Suleman", "Vehova"],
        "Layyah": ["Layyah", "Choubara", "Karor Lal Esan"],
        "Muzaffargarh": ["Muzaffargarh", "Alipur", "Jatoi"],
        "Kot Addu": ["Kot Addu", "Chowk Sarwar Shaheed"],
        "Rajanpur": ["Rajanpur", "Jampur", "Rojhan"]
      },
      "Sahiwal Division": {
        "Sahiwal": ["Sahiwal", "Chichawatni"],
        "Okara": ["Okara", "Depalpur", "Renala Khurd"],
        "Pakpattan": ["Pakpattan", "Arifwala"]
      }
    },

    "Sindh": {
      "Karachi Division": {
        "Karachi East": ["Gulshan-e-Iqbal", "Ferozabad", "Jamshed Quarters", "Gulzar-e-Hijri", "Sohrab Goth"],
        "Karachi South": ["Saddar", "Clifton", "Defence (DHA)", "Lyari", "Civil Lines"],
        "Karachi Central": ["Gulberg", "Liaquatabad", "Nazimabad", "New Karachi", "North Nazimabad"],
        "Karachi West": ["Orangi", "Mominabad", "SITE", "Manghopir"],
        "Korangi": ["Korangi", "Landhi", "Model Colony", "Shah Faisal"],
        "Malir": ["Malir", "Bin Qasim", "Gadap", "Ibrahim Hyderi", "Murad Memon", "Shah Murad"],
        "Keamari": ["Keamari", "Baldia", "Mauripur", "Moriro Mirbahar"]
      },
      "Hyderabad Division": {
        "Hyderabad": ["Hyderabad City", "Latifabad", "Qasimabad", "Hyderabad Rural"],
        "Dadu": ["Dadu", "Johi", "Khairpur Nathan Shah", "Mehar"],
        "Jamshoro": ["Kotri", "Manjhand", "Sehwan", "Thana Bula Khan"],
        "Matiari": ["Matiari", "Hala", "Saeedabad"],
        "Tando Allahyar": ["Tando Allahyar", "Chamber", "Jhando Mari"],
        "Tando Muhammad Khan": ["Tando Muhammad Khan", "Bulri Shah Karim", "Tando Ghulam Hyder"]
      },
      "Banbhore Division": {
        "Thatta": ["Thatta", "Ghorabari", "Keti Bunder", "Mirpur Sakro"],
        "Sujawal": ["Sujawal", "Jati", "Kharo Chan", "Mirpur Bathoro", "Shah Bunder"],
        "Badin": ["Badin", "Golarchi", "Matli", "Talhar", "Tando Bago"]
      },
      "Sukkur Division": {
        "Sukkur": ["Sukkur City", "New Sukkur", "Pano Akil", "Rohri", "Salehpat"],
        "Ghotki": ["Ghotki", "Daharki", "Khangarh", "Mirpur Mathelo", "Ubauro"],
        "Khairpur": ["Khairpur", "Faiz Ganj", "Gambat", "Kingri", "Kot Diji", "Mirwah", "Nara", "Sobhodero"]
      },
      "Larkana Division": {
        "Larkana": ["Larkana", "Bakrani", "Dokri", "Ratodero"],
        "Kamber Shahdadkot": ["Qambar", "Mirokhan", "Nasirabad", "Qubo Saeed Khan", "Shahdadkot", "Sijawal Junejo", "Warah"],
        "Jacobabad": ["Jacobabad", "Garhi Khairo", "Thul"],
        "Kashmore": ["Kandhkot", "Kashmore", "Tangwani"],
        "Shikarpur": ["Shikarpur", "Garhi Yasin", "Khanpur", "Lakhi"]
      },
      "Mirpur Khas Division": {
        "Mirpur Khas": ["Mirpur Khas", "Digri", "Hussain Bux Mari", "Jhuddo", "Kot Ghulam Muhammad", "Shujaabad", "Sindhri"],
        "Tharparkar": ["Mithi", "Chachro", "Dahli", "Diplo", "Islamkot", "Kaloi", "Nagarparkar"],
        "Umerkot": ["Umerkot", "Kunri", "Pithoro", "Samaro"]
      },
      "Shaheed Benazirabad Division": {
        "Shaheed Benazirabad": ["Nawabshah", "Daur", "Kazi Ahmed", "Sakrand"],
        "Naushahro Feroze": ["Naushahro Feroze", "Bhiria", "Kandiaro", "Mehrabpur", "Moro"],
        "Sanghar": ["Sanghar", "Jam Nawaz Ali", "Khipro", "Shahdadpur", "Sinjhoro", "Tando Adam"]
      }
    },

    "Khyber Pakhtunkhwa": {
      "Peshawar Division": {
        "Peshawar": ["Peshawar City", "Badaber", "Chamkani", "Hassan Khel", "Mathra", "Peshtakhara", "Shah Alam"],
        "Charsadda": ["Charsadda", "Shabqadar", "Tangi"],
        "Nowshera": ["Nowshera", "Jehangira", "Pabbi"],
        "Khyber": ["Bara", "Jamrud", "Landi Kotal", "Mula Gori"],
        "Mohmand": ["Ambar Utman Khel", "Baizai", "Halim Zai", "Pindiali", "Prang Ghar", "Safi", "Upper Mohmand"]
      },
      "Mardan Division": {
        "Mardan": ["Mardan", "Ghari Kapura", "Katlang", "Rustam", "Takht Bhai"],
        "Swabi": ["Swabi", "Lahor", "Razar", "Topi"]
      },
      "Malakand Division": {
        "Swat": ["Babuzai (Mingora)", "Bahrain", "Barikot", "Charbagh", "Kabal", "Khwazakhela", "Matta"],
        "Malakand": ["Batkhela (Swat Ranizai)", "Dargai (Sam Ranizai)"],
        "Buner": ["Daggar (Gagra)", "Chagharzai", "Gadezai", "Khudu Khel", "Mandanr"],
        "Lower Dir": ["Timergara", "Adenzai", "Balambat", "Khal", "Lal Qila", "Munda", "Samar Bagh"],
        "Upper Dir": ["Dir", "Barawal", "Kalkot", "Lar Jam", "Sheringal", "Wari"],
        "Lower Chitral": ["Chitral", "Drosh"],
        "Upper Chitral": ["Mastuj", "Mulkhow", "Torkhow"],
        "Shangla": ["Alpuri", "Besham", "Chakesar", "Martung", "Puran"],
        "Bajaur": ["Khar Bajaur", "Bar Chamarkand", "Barang", "Mamund", "Nawagai", "Salarzai", "Utman Khel"]
      },
      "Hazara Division": {
        "Abbottabad": ["Abbottabad", "Havelian", "Lora", "Lower Tanawal"],
        "Haripur": ["Haripur", "Ghazi", "Khanpur"],
        "Mansehra": ["Mansehra", "Baffa Pakhal", "Balakot", "Darband", "Oghi"],
        "Battagram": ["Battagram", "Allai"],
        "Torghar": ["Judba", "Khander"],
        "Upper Kohistan": ["Dassu", "Kandia", "Harban Basha"],
        "Lower Kohistan": ["Pattan", "Bankad"],
        "Kolai-Palas": ["Palas", "Batera Kolai"]
      },
      "Kohat Division": {
        "Kohat": ["Kohat", "Lachi", "Gumbat", "Dara Adam Khel"],
        "Hangu": ["Hangu", "Thall", "Doaba"],
        "Karak": ["Karak", "Banda Daud Shah", "Takht-e-Nasrati"],
        "Kurram": ["Lower Kurram (Sadda)", "Upper Kurram (Parachinar)", "Central Kurram"],
        "Orakzai": ["Central Orakzai", "Lower Orakzai", "Upper Orakzai", "Ismail Zai"]
      },
      "Bannu Division": {
        "Bannu": ["Bannu", "Domel", "Kakki", "Miryan", "Wazir"],
        "Lakki Marwat": ["Lakki Marwat", "Naurang", "Ghazni Khel", "Sari Naurang"],
        "North Waziristan": ["Miranshah", "Mir Ali", "Datta Khel", "Dossali", "Ghulam Khan", "Razmak", "Shewa", "Spinwam"]
      },
      "Dera Ismail Khan Division": {
        "Dera Ismail Khan": ["Dera Ismail Khan", "Daraban", "Kulachi", "Paharpur", "Paroa"],
        "Tank": ["Tank", "Jandola"],
        "Upper South Waziristan": ["Ladha", "Makeen", "Sararogha", "Tiarza"],
        "Lower South Waziristan": ["Wana", "Birmal", "Shakai", "Toi Khulla"]
      }
    },

    "Balochistan": {
      "Quetta Division": {
        "Quetta": ["Quetta City", "Quetta Saddar", "Panjpai"],
        "Pishin": ["Pishin", "Barshore", "Huramzai", "Karezat", "Saranan"],
        "Killa Abdullah": ["Killa Abdullah", "Gulistan", "Dobandi"],
        "Chaman": ["Chaman", "Chaman Saddar"]
      },
      "Kalat Division": {
        "Kalat": ["Kalat", "Mangochar", "Gazg", "Johan"],
        "Mastung": ["Mastung", "Dasht", "Kardigap"],
        "Khuzdar": ["Khuzdar", "Naal", "Wadh", "Zehri", "Ornach"],
        "Surab": ["Surab"],
        "Lasbela": ["Uthal", "Bela", "Dureji", "Lakhra"],
        "Hub": ["Hub", "Gadani", "Sonmiani (Winder)", "Sakran"],
        "Awaran": ["Awaran", "Gishkaur", "Jhal Jhao", "Mashkay"]
      },
      "Makran Division": {
        "Gwadar": ["Gwadar", "Jiwani", "Ormara", "Pasni", "Suntsar"],
        "Kech": ["Turbat (Kech)", "Buleda", "Dasht", "Hoshab", "Mand", "Tump", "Zamuran"],
        "Panjgur": ["Panjgur", "Gichk", "Gowargo", "Paroom"]
      },
      "Nasirabad Division": {
        "Nasirabad": ["Dera Murad Jamali", "Baba Kot", "Chattar", "Tamboo"],
        "Jafarabad": ["Jhatpat (Dera Allah Yar)", "Gandakha"],
        "Usta Muhammad": ["Usta Muhammad", "Gandakha"],
        "Sohbatpur": ["Sohbatpur", "Faridabad", "Manjhipur"],
        "Jhal Magsi": ["Jhal Magsi", "Gandawa", "Mirpur"],
        "Kachhi": ["Dhadar", "Bhag", "Mach", "Sanni"]
      },
      "Sibi Division": {
        "Sibi": ["Sibi", "Kutmandai", "Lehri", "Sangan"],
        "Ziarat": ["Ziarat", "Sinjawi"],
        "Harnai": ["Harnai", "Shahrig", "Khost"],
        "Kohlu": ["Kohlu", "Kahan", "Mawand", "Tambo"],
        "Dera Bugti": ["Dera Bugti", "Phelawagh", "Sui"]
      },
      "Zhob Division": {
        "Zhob": ["Zhob", "Ashwat", "Kashatu", "Qamar Din Karez", "Sambaza"],
        "Killa Saifullah": ["Killa Saifullah", "Badini", "Muslim Bagh", "Kan Mehtarzai"],
        "Sherani": ["Sherani"]
      },
      "Loralai Division": {
        "Loralai": ["Loralai", "Bori", "Mekhtar"],
        "Duki": ["Duki"],
        "Barkhan": ["Barkhan"],
        "Musakhel": ["Musakhel", "Kingri", "Toisar"]
      },
      "Rakhshan Division": {
        "Nushki": ["Nushki", "Dak"],
        "Chagai": ["Dalbandin", "Chagai", "Nok Kundi", "Taftan"],
        "Kharan": ["Kharan", "Sar-Kharan", "Tohmulk"],
        "Washuk": ["Washuk", "Besima", "Mashkel", "Nag", "Shahgori"]
      }
    },

    "Islamabad Capital Territory": {
      "Islamabad Capital Territory": {
        "Islamabad": ["Islamabad Urban (Sectors)", "Zone I & II", "Zone III & IV (Murree Road / Bani Gala)", "Zone V (GT Road / DHA / Bahria)", "Tarnol / Sector B-17", "Rawat"]
      }
    },

    "Azad Jammu & Kashmir": {
      "Muzaffarabad Division": {
        "Muzaffarabad": ["Muzaffarabad", "Naseerabad (Pattika)"],
        "Hattian Bala": ["Hattian Bala", "Chikar", "Leepa"],
        "Neelum": ["Athmuqam", "Sharda"]
      },
      "Mirpur Division": {
        "Mirpur": ["Mirpur", "Dadyal", "Islamgarh"],
        "Bhimber": ["Bhimber", "Barnala", "Samahni"],
        "Kotli": ["Kotli", "Charhoi", "Duliah Jattan", "Fatehpur Thakiala", "Khuiratta", "Sehnsa"]
      },
      "Poonch Division": {
        "Poonch": ["Rawalakot", "Abbaspur", "Hajira", "Thorar"],
        "Bagh": ["Bagh", "Dhirkot", "Hari Ghel"],
        "Haveli": ["Haveli (Forward Kahuta)", "Khurshidabad", "Mumtazabad"],
        "Sudhnoti": ["Pallandri", "Baloch", "Mang", "Tarar Khel"]
      }
    },

    "Gilgit-Baltistan": {
      "Gilgit Division": {
        "Gilgit": ["Gilgit", "Danyor", "Juglot"],
        "Hunza": ["Aliabad (Hunza)", "Gojal"],
        "Nagar": ["Nagar-I", "Nagar-II (Chalt)"],
        "Ghizer": ["Gahkuch (Punial)", "Ishkoman"],
        "Gupis-Yasin": ["Gupis", "Yasin", "Phander"]
      },
      "Baltistan Division": {
        "Skardu": ["Skardu", "Gultari", "Rondu"],
        "Shigar": ["Shigar", "Gulabpur"],
        "Ghanche": ["Khaplu", "Daghoni", "Mashabrum"],
        "Kharmang": ["Tolti (Kharmang)"]
      },
      "Diamer Division": {
        "Diamer": ["Chilas", "Babusar"],
        "Astore": ["Astore", "Shounter"],
        "Darel": ["Darel"],
        "Tangir": ["Tangir"]
      }
    }
  };

  function getProvinces() {
    return Object.keys(TREE);
  }

  function getDivisions(province) {
    if (province && province !== "all" && TREE[province]) {
      return Object.keys(TREE[province]);
    }
    const out = [];
    for (const p of getProvinces()) {
      out.push(...Object.keys(TREE[p]));
    }
    return out;
  }

  function getDistricts(province, division) {
    if (division && division !== "all") {
      if (province && province !== "all" && TREE[province] && TREE[province][division]) {
        return Object.keys(TREE[province][division]);
      }
      for (const p of getProvinces()) {
        if (TREE[p][division]) return Object.keys(TREE[p][division]);
      }
      return [];
    }
    const out = [];
    const provs = province && province !== "all" && TREE[province] ? [province] : getProvinces();
    for (const p of provs) {
      for (const d of Object.keys(TREE[p])) {
        out.push(...Object.keys(TREE[p][d]));
      }
    }
    return out;
  }

  function getTehsils(province, division, district) {
    if (district && district !== "all") {
      const provs = province && province !== "all" && TREE[province] ? [province] : getProvinces();
      for (const p of provs) {
        const divs = division && division !== "all" && TREE[p][division] ? [division] : Object.keys(TREE[p]);
        for (const dv of divs) {
          if (TREE[p][dv][district]) return [...TREE[p][dv][district]];
        }
      }
      return [];
    }
    const out = [];
    const provs = province && province !== "all" && TREE[province] ? [province] : getProvinces();
    for (const p of provs) {
      const divs = division && division !== "all" && TREE[p][division] ? [division] : Object.keys(TREE[p]);
      for (const dv of divs) {
        for (const dist of Object.keys(TREE[p][dv])) {
          out.push(...TREE[p][dv][dist]);
        }
      }
    }
    return out;
  }

  function fillSelect(el, items, defaultValue, defaultLabel) {
    if (!el) return;
    const prev = el.value;
    const html = [`<option value="${defaultValue}">${defaultLabel}</option>`]
      .concat(items.map(name => `<option value="${name}">${name}</option>`))
      .join("");
    el.innerHTML = html;
    if (prev && items.includes(prev)) {
      el.value = prev;
    } else {
      el.value = defaultValue;
    }
  }

  /**
   * Wire 4 cascading <select> controls: Province -> Division -> District -> Tehsil.
   * mode: "filter" (defaults to "all" + "All ...") or "form" (defaults to "" + "Select ...")
   */
  function initCascade(opts) {
    const provEl = opts.provinceEl;
    const divEl = opts.divisionEl;
    const distEl = opts.districtEl;
    const tehEl = opts.tehsilEl;
    const isForm = opts.mode === "form";
    const defVal = isForm ? "" : "all";
    const labels = opts.labels || {
      province: isForm ? "Select Province" : "All Provinces",
      division: isForm ? "Select Division" : "All Divisions",
      district: isForm ? "Select District" : "All Districts",
      tehsil: isForm ? "Select Tehsil" : "All Tehsils"
    };
    const onChange = typeof opts.onChange === "function" ? opts.onChange : null;

    function refresh(changedLevel, triggerCallback) {
      const p = provEl ? provEl.value : defVal;
      if (changedLevel === "init") {
        fillSelect(provEl, getProvinces(), defVal, labels.province);
      }
      const curP = provEl ? provEl.value : defVal;

      const divs = (isForm && (!curP || curP === defVal)) ? [] : getDivisions(curP);
      if (changedLevel === "province") {
        if (divEl) divEl.value = defVal;
        if (distEl) distEl.value = defVal;
        if (tehEl) tehEl.value = defVal;
      }
      fillSelect(divEl, divs, defVal, labels.division);
      if (divEl) divEl.disabled = isForm && (!curP || curP === defVal);

      const curDv = divEl ? divEl.value : defVal;
      const dists = (isForm && (!curDv || curDv === defVal)) ? [] : getDistricts(curP, curDv);
      if (changedLevel === "division") {
        if (distEl) distEl.value = defVal;
        if (tehEl) tehEl.value = defVal;
      }
      fillSelect(distEl, dists, defVal, labels.district);
      if (distEl) distEl.disabled = isForm && (!curDv || curDv === defVal);

      const curDist = distEl ? distEl.value : defVal;
      const tehs = (isForm && (!curDist || curDist === defVal)) ? [] : getTehsils(curP, curDv, curDist);
      if (changedLevel === "district") {
        if (tehEl) tehEl.value = defVal;
      }
      fillSelect(tehEl, tehs, defVal, labels.tehsil);
      if (tehEl) tehEl.disabled = isForm && (!curDist || curDist === defVal);

      if (triggerCallback && onChange) {
        onChange({
          province: curP,
          division: divEl ? divEl.value : defVal,
          district: distEl ? distEl.value : defVal,
          tehsil: tehEl ? tehEl.value : defVal
        });
      }
    }

    refresh("init", false);

    provEl?.addEventListener("change", () => refresh("province", true));
    divEl?.addEventListener("change", () => refresh("division", true));
    distEl?.addEventListener("change", () => refresh("district", true));
    tehEl?.addEventListener("change", () => refresh("tehsil", true));

    return {
      setValues(vals = {}, trigger = false) {
        if (provEl) provEl.value = vals.province || defVal;
        refresh("province", false);
        if (divEl && vals.division) divEl.value = vals.division;
        refresh("division", false);
        if (distEl && vals.district) distEl.value = vals.district;
        refresh("district", false);
        if (tehEl && vals.tehsil) tehEl.value = vals.tehsil;
        refresh("tehsil", trigger);
      },
      reset(trigger = false) {
        if (provEl) provEl.value = defVal;
        if (divEl) divEl.value = defVal;
        if (distEl) distEl.value = defVal;
        if (tehEl) tehEl.value = defVal;
        refresh("province", trigger);
      },
      getValues() {
        return {
          province: provEl ? provEl.value : defVal,
          division: divEl ? divEl.value : defVal,
          district: distEl ? distEl.value : defVal,
          tehsil: tehEl ? tehEl.value : defVal
        };
      }
    };
  }

  /**
   * Infer fallback hierarchy from legacy `city` / `society` when DB row omits structured columns.
   */
  function inferLocation(city, society) {
    const c = (city || "").toLowerCase();
    const s = (society || "").toLowerCase();

    if (s.includes("layyah") || s.includes("chobara") || s.includes("choubara")) {
      return {
        province: "Punjab",
        division: "Dera Ghazi Khan Division",
        district: "Layyah",
        tehsil: s.includes("chobara") || s.includes("choubara") ? "Choubara" : "Layyah"
      };
    }
    if (c.includes("lahore")) {
      const tehsil = s.includes("dha") || s.includes("bedian") || s.includes("cantt")
        ? "Lahore Cantt"
        : (s.includes("bahria") || s.includes("sundar") || s.includes("raiwind")
          ? "Raiwind"
          : (s.includes("gulberg") || s.includes("johar") || s.includes("ferozpur") || s.includes("model")
            ? "Model Town"
            : (s.includes("smart city") ? "Shalimar" : "Lahore City")));
      return { province: "Punjab", division: "Lahore Division", district: "Lahore", tehsil };
    }
    if (c.includes("islamabad")) {
      let tehsil = "Islamabad Urban (Sectors)";
      if (s.includes("b-17")) tehsil = "Tarnol / Sector B-17";
      else if (s.includes("dha") || s.includes("capital smart") || s.includes("bahria")) tehsil = "Zone V (GT Road / DHA / Bahria)";
      else if (s.includes("gulberg") || s.includes("bani gala")) tehsil = "Zone III & IV (Murree Road / Bani Gala)";
      return { province: "Islamabad Capital Territory", division: "Islamabad Capital Territory", district: "Islamabad", tehsil };
    }
    if (c.includes("rawalpindi")) {
      return { province: "Punjab", division: "Rawalpindi Division", district: "Rawalpindi", tehsil: "Rawalpindi" };
    }
    if (c.includes("faisalabad")) {
      return {
        province: "Punjab",
        division: "Faisalabad Division",
        district: "Faisalabad",
        tehsil: s.includes("m-3") || s.includes("sahianwala") ? "Chak Jhumra" : "Faisalabad City"
      };
    }
    if (c.includes("sialkot")) {
      return { province: "Punjab", division: "Gujranwala Division", district: "Sialkot", tehsil: "Sialkot" };
    }
    if (c.includes("multan")) {
      return { province: "Punjab", division: "Multan Division", district: "Multan", tehsil: "Multan City" };
    }
    if (c.includes("karachi")) {
      return {
        province: "Sindh",
        division: "Karachi Division",
        district: s.includes("scheme 33") || s.includes("gulshan") ? "Karachi East" : "Karachi South",
        tehsil: s.includes("scheme 33") ? "Gulzar-e-Hijri" : "Defence (DHA)"
      };
    }
    if (c.includes("peshawar")) {
      return { province: "Khyber Pakhtunkhwa", division: "Peshawar Division", district: "Peshawar", tehsil: "Peshawar City" };
    }
    if (c.includes("kohat")) {
      return { province: "Khyber Pakhtunkhwa", division: "Kohat Division", district: "Kohat", tehsil: "Kohat" };
    }
    return { province: "", division: "", district: "", tehsil: "" };
  }

  global.PK_LOCATIONS = Object.freeze({
    tree: TREE,
    getProvinces,
    getDivisions,
    getDistricts,
    getTehsils,
    initCascade,
    inferLocation
  });
})(window);
