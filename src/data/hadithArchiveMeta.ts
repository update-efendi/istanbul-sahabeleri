export interface HadithArchiveSummary {
  total: number;
  books: Record<string, number>;
}

export const HADITH_ARCHIVE_META: Record<string, HadithArchiveSummary> = {
  "ebu-eyyub-el-ensari": {
    "total": 76,
    "books": {
      "Sahîh-i Buhârî": 11,
      "Sahîh-i Müslim": 22,
      "Sünen-i Ebû Dâvûd": 10,
      "Sünen-i Tirmizî": 12,
      "Sünen-i Nesâî": 6,
      "Sünen-i İbn Mâce": 15
    }
  },
  "ebu-zerr-el-gifari": {
    "total": 171,
    "books": {
      "Sahîh-i Buhârî": 38,
      "Sahîh-i Müslim": 30,
      "Sünen-i Ebû Dâvûd": 35,
      "Sünen-i Tirmizî": 32,
      "Sünen-i Nesâî": 1,
      "Sünen-i İbn Mâce": 35
    }
  },
  "cabir-bin-abdullah": {
    "total": 1319,
    "books": {
      "Sahîh-i Buhârî": 283,
      "Sahîh-i Müslim": 400,
      "Sünen-i Ebû Dâvûd": 244,
      "Sünen-i Tirmizî": 171,
      "Sünen-i Nesâî": 24,
      "Sünen-i İbn Mâce": 197
    }
  },
  "ebu-said-el-hudri": {
    "total": 810,
    "books": {
      "Sahîh-i Buhârî": 194,
      "Sahîh-i Müslim": 218,
      "Sünen-i Ebû Dâvûd": 116,
      "Sünen-i Tirmizî": 132,
      "Sünen-i Nesâî": 13,
      "Sünen-i İbn Mâce": 137
    }
  },
  "ebud-derda": {
    "total": 91,
    "books": {
      "Sahîh-i Buhârî": 8,
      "Sahîh-i Müslim": 11,
      "Sünen-i Ebû Dâvûd": 23,
      "Sünen-i Tirmizî": 24,
      "Sünen-i İbn Mâce": 25
    }
  },
  "amr-bin-as": {
    "total": 23,
    "books": {
      "Sahîh-i Buhârî": 1,
      "Sahîh-i Müslim": 3,
      "Sünen-i Ebû Dâvûd": 8,
      "Sünen-i Tirmizî": 7,
      "Sünen-i İbn Mâce": 4
    }
  },
  "hz-kab": {
    "total": 54,
    "books": {
      "Sahîh-i Buhârî": 24,
      "Sahîh-i Müslim": 6,
      "Sünen-i Ebû Dâvûd": 12,
      "Sünen-i Tirmizî": 5,
      "Sünen-i Nesâî": 2,
      "Sünen-i İbn Mâce": 5
    }
  },
  "sufyan-ibn-i-uyeyne": {
    "total": 276,
    "books": {
      "Sahîh-i Buhârî": 11,
      "Sahîh-i Müslim": 250,
      "Sünen-i Ebû Dâvûd": 11,
      "Sünen-i Tirmizî": 4
    }
  }
};
