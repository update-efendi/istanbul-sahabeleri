export interface HadithArchiveSummary {
  total: number;
  books: Record<string, number>;
}

export const HADITH_ARCHIVE_META: Record<string, HadithArchiveSummary> = {
  "ebu-eyyub-el-ensari": {
    "total": 90,
    "books": {
      "Sahîh-i Buhârî": 11,
      "Sahîh-i Müslim": 29,
      "Sünen-i Ebû Dâvûd": 10,
      "Sünen-i Tirmizî": 19,
      "Sünen-i Nesâî": 6,
      "Sünen-i İbn Mâce": 15
    }
  },
  "ebu-zerr-el-gifari": {
    "total": 192,
    "books": {
      "Sahîh-i Buhârî": 40,
      "Sahîh-i Müslim": 44,
      "Sünen-i Ebû Dâvûd": 36,
      "Sünen-i Tirmizî": 35,
      "Sünen-i Nesâî": 1,
      "Sünen-i İbn Mâce": 36
    }
  },
  "cabir-bin-abdullah": {
    "total": 1444,
    "books": {
      "Sahîh-i Buhârî": 290,
      "Sahîh-i Müslim": 469,
      "Sünen-i Ebû Dâvûd": 248,
      "Sünen-i Tirmizî": 211,
      "Sünen-i Nesâî": 24,
      "Sünen-i İbn Mâce": 202
    }
  },
  "ebu-said-el-hudri": {
    "total": 864,
    "books": {
      "Sahîh-i Buhârî": 199,
      "Sahîh-i Müslim": 239,
      "Sünen-i Ebû Dâvûd": 118,
      "Sünen-i Tirmizî": 154,
      "Sünen-i Nesâî": 13,
      "Sünen-i İbn Mâce": 141
    }
  },
  "ebud-derda": {
    "total": 99,
    "books": {
      "Sahîh-i Buhârî": 9,
      "Sahîh-i Müslim": 12,
      "Sünen-i Ebû Dâvûd": 24,
      "Sünen-i Tirmizî": 28,
      "Sünen-i İbn Mâce": 26
    }
  },
  "amr-bin-as": {
    "total": 28,
    "books": {
      "Sahîh-i Buhârî": 2,
      "Sahîh-i Müslim": 5,
      "Sünen-i Ebû Dâvûd": 8,
      "Sünen-i Tirmizî": 8,
      "Sünen-i İbn Mâce": 5
    }
  },
  "hz-kab": {
    "total": 58,
    "books": {
      "Sahîh-i Buhârî": 27,
      "Sahîh-i Müslim": 7,
      "Sünen-i Ebû Dâvûd": 12,
      "Sünen-i Tirmizî": 5,
      "Sünen-i Nesâî": 2,
      "Sünen-i İbn Mâce": 5
    }
  },
  "sufyan-ibn-i-uyeyne": {
    "total": 295,
    "books": {
      "Sahîh-i Buhârî": 11,
      "Sahîh-i Müslim": 258,
      "Sünen-i Ebû Dâvûd": 14,
      "Sünen-i Tirmizî": 12
    }
  }
};
