/**
 * Expected data for various pages and components
 */
export const EXPECTED_DATA = {
  LANGUAGES: {
    EN: 'EN',
    VN: 'VN',
  },
  
  PAGES: {
    HOME: {
      EN: {
        TITLE: 'Blog Personal',
        HEADING: 'Transform ideas into impact.',
        URL_PART: '/en',
      },
      VN: {
        TITLE: 'Blog Personal',
        HEADING: 'Biến ý tưởng thành tác động.',
        URL_PART: '/vi',
      },
    },
    ABOUT: {
      EN: {
        URL_PART: '/about',
      },
      VN: {
        URL_PART: '/about',
      },
    },
    POSTS: {
      EN: {
        URL_PART: '/posts',
      },
      VN: {
        URL_PART: '/posts',
      },
    },
    TRENDING: {
      EN: {
        URL_PART: '/posts?sort=trending',
      },
      VN: {
        URL_PART: '/posts?sort=trending',
      },
    },
    POPULAR: {
      EN: {
        URL_PART: '/posts?sort=popular',
      },
      VN: {
        URL_PART: '/posts?sort=popular',
      },
    },
    CMS: {
      EN: {
        URL_PART: '/cms/personal',
      },
      VN: {
        URL_PART: '/cms/personal',
      },
    },
    INFO: {
      EN: {
        URL_PART: '/info',
      },
      VN: {
        URL_PART: '/info',
      },
    },
    CONTACT: {
      EN: {
        URL_PART: '/contact',
      },
      VN: {
        URL_PART: '/contact',
      },
    },
    PRIVACY: {
      EN: {
        URL_PART: '/privacy',
      },
      VN: {
        URL_PART: '/privacy',
      },
    },
    WRITE: {
      EN: {
        URL_PART: '/write',
      },
      VN: {
        URL_PART: '/write',
      },
    },
  },

  NAVIGATION_ITEMS: {
    EN: ['Home', 'Trending', 'Most Popular', 'About', 'CMS', 'Information'],
    VN: ['Trang chủ', 'Xu hướng', 'Phổ biến nhất', 'Về tôi', 'CMS', 'Thông tin'],
  },

  FOOTER_LINKS: {
    EN: {
      MAIN: 'Blog Person',
      LINKS: ['About', 'Contact', 'Privacy Policy'],
      SOCIAL: ['facebook', 'linkedin', 'github'],
    },
  },

  CONSOLE_ERROR_ALLOWLIST: [
    // Add any known third-party errors that are acceptable here
    // Example: 'Ads conversion tracking'
  ],
};

export const SEARCH_TEST_DATA = {
  VALID_SEARCHES: ['JavaScript', 'React', 'TypeScript'],
  EMPTY_SEARCH: '',
};

export const RESPONSIVE_TEST_DATA = {
  VIEWPORTS: {
    DESKTOP: { width: 1920, height: 1080 },
    LAPTOP: { width: 1366, height: 768 },
    TABLET: { width: 768, height: 1024 },
    MOBILE: { width: 375, height: 667 },
  },
};
