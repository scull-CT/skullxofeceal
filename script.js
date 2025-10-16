const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});

function files(index) {
  return `./${index + 1}.png`;
}

const frameCount = 65;
const images = [];
const imageSequence = { frame: 9 };

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = files(i);
  images.push(img);
}

images[0].onload = render;

gsap.registerPlugin(ScrollTrigger);
gsap.to(imageSequence, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    scrub: 0.15,
    trigger: "#main",
    start: "top top",
    end: "100% top",
    scroller: window,
  },
  onUpdate: render,
});

function scaleIMAGE(img, ctx) {
  const canvasRatio = canvas.width / canvas.height;
  const imageRatio = img.width / img.height;
  let width, height;

  if (imageRatio > canvasRatio) {
    width = canvas.width;
    height = width / imageRatio;
  } else {
    height = canvas.height;
    width = height * imageRatio;
  }

  const x = (canvas.width - width);
  const y = (canvas.height - height);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, x, y, width, height);
}

function render() {
  const img = images[imageSequence.frame];
  if (img.complete) {
    scaleIMAGE(img, context);
  }
}
