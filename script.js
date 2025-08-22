// Dark Mode Toggle
const toggleBtn = document.getElementById('themeToggle');
if(toggleBtn){
  toggleBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  });
}

// Typing Animation
const typingElement = document.getElementById('typing');
if(typingElement){
  const texts = ["Frontend Developer", "Web Designer", "Coder"];
  let index = 0, charIndex = 0, currentText = "";

  function type(){
    if(charIndex < texts[index].length){
      currentText += texts[index].charAt(charIndex);
      typingElement.textContent = currentText;
      charIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 1200);
    }
  }

  function erase(){
    if(charIndex > 0){
      currentText = currentText.slice(0, -1);
      typingElement.textContent = currentText;
      charIndex--;
      setTimeout(erase, 60);
    } else {
      index = (index + 1) % texts.length;
      setTimeout(type, 200);
    }
  }

  type();
}

// Contact Form Fake Submit
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    document.getElementById('contactStatus').innerText = "Thank you! Your message has been received.";
    form.reset();
  });
}

