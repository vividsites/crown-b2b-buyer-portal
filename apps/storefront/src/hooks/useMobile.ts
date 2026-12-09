import { useEffect, useState } from 'react';

import { useFeatureFlag } from '@/hooks/useFeatureFlag';

const MOBILE_BREAKPOINT_PX = 768;

// Crown: the body reports a width of 0 until the storefront page has been laid
// out, which can still be the case when the portal opens straight onto
// login.php. Use the viewport width then, or desktop gets the mobile layout.
const isMobileWidth = () =>
  (document.body.clientWidth || window.innerWidth) <= MOBILE_BREAKPOINT_PX;

const useMobile = (): [boolean] => {
  const dedupeStorefrontConfigFetchCalls = useFeatureFlag(
    'B2B-5309.dedupe_storefront_config_fetch_calls',
  );

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    dedupeStorefrontConfigFetchCalls ? isMobileWidth() : false,
  );

  useEffect(() => {
    const resize = () => {
      setIsMobile(isMobileWidth());
    };

    if (!dedupeStorefrontConfigFetchCalls) {
      resize();
    }

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, [dedupeStorefrontConfigFetchCalls]);

  return [isMobile];
};

export { useMobile };
