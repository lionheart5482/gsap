function select(elementName) {
  const element = document.querySelector(elementName);
  return element;
}
gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);
const animation = gsap.timeline();
const desc = new SplitText(".desc", { type: "chars, words" });
animation
  .from(".logo", { width: 0, duration: 2, ease: "power1.in" })
  .from(desc.words, { yPercent: -50, stagger: 0.05, duration: 0.4 });
ScrollTrigger.create({
  trigger: ".content2",
  start: "top 0",
  end: "+=200px",
  markers: true,
  animation,
  pin: true,
  scrub: true,
  pinSpacing:false,
});

GSDevTools.create({ animation: animation });
