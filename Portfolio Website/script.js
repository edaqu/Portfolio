const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}

function sendMail(event){
    event.preventDefault();
    var params = {
        email: document.getElementById("email").value ,
    };
const serviceID = "service_jvjuwpm";
const templateID = "template_qi7uve2";

emailjs.send(serviceID,templateID,params)
.then(
    res =>{
        document.getElementById("email").value ="";
        document.getElementById("confirmationMessage").style.color = "green";
        document.getElementById("confirmationMessage").textContent = "Email sent successfully!";
        console.log(res);
    })
.catch((err) => {
    document.getElementById("confirmationMessage").style.color = "red";
    document.getElementById("confirmationMessage").textContent = "Failed to send email.";
    console.log(err);
});

}

const portfolioMenuButton = document.getElementById('menu-icon');
const portfolioNav = document.getElementById('portfolio-nav');
const portfolioMobileLayout = window.matchMedia('(max-width: 767px)');

function setPortfolioMenu(open) {
  portfolioNav.classList.toggle('is-open', open);
  portfolioMenuButton.setAttribute('aria-expanded', String(open));
}

portfolioMenuButton.addEventListener('click', () => {
  const isOpen = portfolioMenuButton.getAttribute('aria-expanded') === 'true';
  setPortfolioMenu(!isOpen);
});

portfolioNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setPortfolioMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && portfolioNav.classList.contains('is-open')) {
    setPortfolioMenu(false);
    portfolioMenuButton.focus();
  }
});

portfolioMobileLayout.addEventListener('change', () => setPortfolioMenu(false));

