import type { WeddingConfig } from '../src/types/wedding'

// Copy into src/config/wedding.config.ts, changing the type import to '../types/wedding'.
// Fill every YOUR_, CUSTOMER_, BRIDE_, GROOM_ and PERSON_ placeholder.
// Blank Burmese personal names use the supplied English names; never invent spellings.
export const weddingConfig: WeddingConfig = {
  "bride": {
    "name": {
      "en": "BRIDE_ENGLISH_NAME",
      "my": "BRIDE_BURMESE_NAME"
    },
    "displayName": {
      "en": "BRIDE_DISPLAY_NAME",
      "my": "BRIDE_BURMESE_DISPLAY_NAME"
    }
  },
  "groom": {
    "name": {
      "en": "GROOM_ENGLISH_NAME",
      "my": "GROOM_BURMESE_NAME"
    },
    "displayName": {
      "en": "GROOM_DISPLAY_NAME",
      "my": "GROOM_BURMESE_DISPLAY_NAME"
    }
  },
  "displayNames": {
    "en": "COUPLE_DISPLAY_NAMES",
    "my": "COUPLE_BURMESE_DISPLAY_NAMES"
  },
  "initials": "YOUR_INITIALS",
  "date": "2030-06-15",
  "timezone": "America/Los_Angeles",
  "startTime": "2030-06-15T16:00:00-07:00",
  "endTime": "2030-06-15T22:00:00-07:00",
  "dateLabel": {
    "en": "YOUR_WEDDING_DATE_LABEL",
    "my": "YOUR_BURMESE_DATE_LABEL"
  },
  "timeLabel": {
    "en": "4:00 PM",
    "my": "ညနေ ၄ နာရီ"
  },
  "invitation": {
    "en": "Request the honor of your presence",
    "my": "ကျွန်ုပ်တို့၏ မင်္ဂလာပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ရိုသေစွာ ဖိတ်ကြားအပ်ပါသည်။"
  },
  "hero": {
    "src": "/images/wedding/customer-hero.webp",
    "alt": {
      "en": "YOUR_PHOTO_DESCRIPTION",
      "my": "YOUR_BURMESE_PHOTO_DESCRIPTION"
    },
    "position": "center",
    "width": 1600,
    "height": 1067
  },
  "couplePhoto": {
    "src": "/images/wedding/customer-couplePhoto.webp",
    "alt": {
      "en": "YOUR_PHOTO_DESCRIPTION",
      "my": "YOUR_BURMESE_PHOTO_DESCRIPTION"
    },
    "position": "center",
    "width": 1600,
    "height": 1067
  },
  "venue": {
    "name": {
      "en": "YOUR_VENUE_NAME",
      "my": "YOUR_VENUE_NAME"
    },
    "shortName": {
      "en": "YOUR_VENUE_NAME",
      "my": "YOUR_VENUE_NAME"
    },
    "subtitle": {
      "en": "",
      "my": ""
    },
    "address": {
      "en": "YOUR_VENUE_ADDRESS",
      "my": "YOUR_VENUE_ADDRESS"
    },
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=YOUR_VENUE_ADDRESS",
    "introduction": {
      "en": "YOUR_VENUE_MESSAGE",
      "my": "YOUR_BURMESE_VENUE_MESSAGE"
    },
    "instructions": []
  },
  "dressCode": {
    "title": {
      "en": "Cocktail Attire",
      "my": "ပွဲတက်ဝတ်စုံ"
    },
    "description": {
      "en": "Suggested color palette for your attire",
      "my": "ဝတ်စုံအတွက် အကြံပြုထားသော အရောင်များ"
    },
    "forHer": {
      "en": "Cocktail dress, midi or floor-length gown in soft tones",
      "my": "အရောင်နုနု ပွဲတက်ဂါဝန်၊ ဒူးအောက်ရှည် သို့မဟုတ် ကြမ်းပြင်အထိရှည်သော ဂါဝန်များ ဝတ်ဆင်နိုင်ပါသည်။"
    },
    "forHim": {
      "en": "Suit or dress shirt with slacks and ties are optional",
      "my": "အနောက်တိုင်းဝတ်စုံ သို့မဟုတ် ရှပ်အင်္ကျီနှင့် စတိုင်ဘောင်းဘီ ဝတ်ဆင်နိုင်ပါသည်။ နက်ကတိုင်မှာ မိမိနှစ်သက်ရာဖြစ်ပါသည်။"
    },
    "note": {
      "en": "We kindly ask that guests avoid white or ivory attire.",
      "my": "အဖြူရောင်နှင့် ဆင်စွယ်ရောင် ဝတ်စုံများကို ရှောင်ရှားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။"
    },
    "swatches": [
      {
        "name": {
          "en": "Lilac",
          "my": "ခရမ်းနု"
        },
        "hex": "#CBBBD8"
      },
      {
        "name": {
          "en": "Dusty Rose",
          "my": "နှင်းဆီနု"
        },
        "hex": "#D4A5A5"
      },
      {
        "name": {
          "en": "Sage",
          "my": "စိမ်းနု"
        },
        "hex": "#B8C5B0"
      },
      {
        "name": {
          "en": "Taupe",
          "my": "မီးခိုးညို"
        },
        "hex": "#C4B5A0"
      },
      {
        "name": {
          "en": "Powder Blue",
          "my": "ပြာနု"
        },
        "hex": "#B8D4E0"
      },
      {
        "name": {
          "en": "Mauve",
          "my": "ခရမ်းနှင်းဆီ"
        },
        "hex": "#C9ADA7"
      },
      {
        "name": {
          "en": "Stone",
          "my": "ကျောက်ရောင်"
        },
        "hex": "#D5C9B1"
      },
      {
        "name": {
          "en": "Terracotta",
          "my": "အုတ်နီ"
        },
        "hex": "#C8897C"
      }
    ]
  },
  "timeline": [
    {
      "icon": "GlassWater",
      "time": {
        "en": "4:00 PM",
        "my": "ညနေ ၄:၀၀ နာရီ"
      },
      "title": {
        "en": "Guests Arrival",
        "my": "ဧည့်သည်များကို ကြိုဆိုခြင်း"
      },
      "description": {
        "en": "YOUR_EVENT_DESCRIPTION",
        "my": "YOUR_BURMESE_EVENT_DESCRIPTION"
      },
      "tone": "event1"
    }
  ],
  "entourage": [
    {
      "role": {
        "en": "Bridesmaids",
        "my": "သတို့သမီး အရံများ"
      },
      "members": [
        {
          "name": {
            "en": "PERSON_ENGLISH_NAME",
            "my": ""
          },
          "displayName": {
            "en": "PERSON_ENGLISH_NAME",
            "my": ""
          },
          "role": {
            "en": "Bridesmaid",
            "my": "သတို့သမီး အရံ"
          }
        }
      ]
    }
  ],
  "gifts": {
    "message": {
      "en": "Your presence at our wedding is the greatest gift of all. If you would like to honor us with a gift, a contribution towards our future together would mean a lot.",
      "my": "မင်္ဂလာပွဲသို့ သင်တို့ ကြွရောက်ချီးမြှင့်ပေးခြင်းသည် အကောင်းဆုံး လက်ဆောင်ဖြစ်ပါသည်။ လက်ဆောင်ပေးလိုပါက ကျွန်ုပ်တို့၏ အနာဂတ်ဘဝအတွက် ပါဝင်ကူညီပေးမှုကို ကျေးဇူးတင်စွာ လက်ခံပါမည်။"
    },
    "inPerson": {
      "en": "For guests who prefer to give in person, a designated card box will be available at the venue during the reception.",
      "my": "လူကိုယ်တိုင် လက်ဆောင်ပေးလိုသူများအတွက် ဧည့်ခံပွဲ၌ လက်ဆောင်စာအိတ်ထည့်ရန် နေရာ စီစဉ်ထားပါမည်။"
    },
    "thankYou": {
      "en": "We are incredibly thankful for your love and support. Having you there matters most.",
      "my": "ချစ်ခင်အားပေးမှုအားလုံးအတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။ သင်တို့ ကိုယ်တိုင် ရောက်ရှိပေးခြင်းကိုသာ အလေးထားပါသည်။"
    },
    "methods": [
      {
        "id": "registry",
        "type": "registry",
        "title": {
          "en": "Our Registry",
          "my": "လက်ဆောင်စာရင်း"
        },
        "url": "https://registry.example.com/YOUR_REGISTRY"
      },
      {
        "id": "venmo",
        "type": "venmo",
        "title": {
          "en": "Venmo",
          "my": "Venmo"
        },
        "account": "YOUR_VENMO_HANDLE",
        "qr": {
          "src": "/images/gifts/customer-venmo.png",
          "alt": {
            "en": "Venmo gift QR code",
            "my": "Venmo လက်ဆောင် QR ကုဒ်"
          },
          "position": "center",
          "width": 500,
          "height": 500
        }
      },
      {
        "id": "zelle",
        "type": "zelle",
        "title": {
          "en": "Zelle",
          "my": "Zelle"
        },
        "account": "YOUR_APPROVED_ZELLE_CONTACT"
      }
    ]
  },
  "closing": {
    "message": {
      "en": "We can't wait to celebrate with you",
      "my": "သင်တို့နှင့်အတူ မင်္ဂလာပွဲ ဆင်နွှဲရမည့်နေ့ကို ဝမ်းမြောက်စွာ စောင့်မျှော်နေပါသည်။"
    }
  },
  "sections": {
    "countdown": true,
    "dressCode": true,
    "timeline": true,
    "entourage": true,
    "gifts": true,
    "closing": true
  }
}
