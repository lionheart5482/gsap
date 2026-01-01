function select(elementName) {
  const element = document.querySelector(elementName);
  return element;
}
gsap.registerPlugin(SplitText);
const animation = gsap.timeline();
const splitText = new SplitText('.logo_text',{type:'chars, words'});
debugger;
GSDevTools.create({ animation});
