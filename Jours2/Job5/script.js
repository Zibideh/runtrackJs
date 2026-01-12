let footer = document.getElementById("footer");

window.addEventListener("scroll", () => {
  let scrollTop = window.scrollY;
  let docHeight = document.documentElement.scrollHeight - window.innerHeight;
  let scrollPercent = (scrollTop / docHeight) * 100;
    
  const red =Math.round(255*(1-(scrollPercent/100)));
    const green =Math.round(255*(scrollPercent/100));
    footer.style.backgroundColor = `rgb(${red},${green},0)`;

  footer.style.width = scrollPercent + "%";
});

