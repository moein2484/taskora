
import svgCaptcha from "svg-captcha";

const generateCaptcha = () => {
  const captcha = svgCaptcha.create({
    size: 5,
    ignoreChars: "0o1iIl",
    noise: 2,
    color: true,
    background: "#f8fafc",
    width: 160,
    height: 60,
    fontSize: 48,
  });

  return {
    text: captcha.text,
    svg: captcha.data,
  };
};

export default generateCaptcha;
