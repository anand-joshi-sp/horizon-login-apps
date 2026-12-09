(function () {
  var consent = {
    acknowledgedAtUtc: "2026-10-28T15:00:38.404Z",
    version: 1,
  };

  var origins = window.__HORIZON_MANAGED_ORIGINS__ || [
    window.location.origin,
  ];

  var userOriginConfig = {
    iscOrigins: [],
    managedAppOrigins: origins,
  };

  try {
    localStorage.setItem(
      "sp-recorder.disclosure-consent.v1",
      JSON.stringify(consent)
    );
    localStorage.setItem("userOriginConfig", JSON.stringify(userOriginConfig));
  } catch (e) {
    console.warn("Could not set SailPoint recorder localStorage keys", e);
  }
})();