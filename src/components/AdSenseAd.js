import React, { useEffect } from "react";

const AdSenseAd = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7087669298014485";
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);

    // Initialize AdSense
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, []);

  return (
    <>
      {/* AdSense ad element */}
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-7087669298014485"
        data-ad-slot="6851233474"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </>
  );
};

export default AdSenseAd;
