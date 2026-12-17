const whiteList = [
  "http://localhost:3500",
  "http://127.0.0.1:5500",
  "https://mywebsite.com",
];

const corsOption = {
  origin: (origin, callback) => {
    if (whiteList.indexOf(origin) !== -1 || !origin) {
      // "!origin" should be ***REMOVED in Deployment Process
      callback(null, true);
    } else {
      callback(new Error("Not Allowed by Origin"));
    }
  },
  optionsSuccessStatus: 200,
};

module.exports = { corsOption, whiteList };
