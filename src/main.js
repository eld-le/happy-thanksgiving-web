import "./style.css";

let tl = gsap.timeline({ defaults: { ease: "SlowMo.easeOut" } });

tl.to("#animate", { y: "0%", duration: 1, stagger: 0.2 });
tl.to(".content", { y: "100%", duration: 1.5, delay: 0.5 });
tl.from(".icon", { x: -100, opacity: 0, duration: 0.5, delay: 0.5 });
tl.from(".container nav li", {
  x: 50,
  opacity: 0,
  duration: 0.5,
  stagger: 0.2,
});
tl.from("h2", { x: -100, opacity: 0, duration: 1 });
tl.from(".profile", { x: 100, opacity: 0, duration: 1 });
tl.from(".foot", { x: 50, opacity: 0, duration: 1, stagger: 0.2 });
