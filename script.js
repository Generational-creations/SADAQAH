
(function(){
var menuButton=document.querySelector('.menu-toggle');
var primaryNav=document.getElementById('primary-nav');
var siteHeader=document.querySelector('header');
function updateHeader(){
  if(siteHeader)siteHeader.classList.toggle('is-scrolled',window.scrollY>20);
}
window.addEventListener('scroll',updateHeader,{passive:true});
updateHeader();
var backToTop=document.querySelector('.back-to-top');
function updateBackToTop(){
  if(backToTop)backToTop.hidden=window.scrollY<300;
}
if(backToTop){
  backToTop.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:'smooth'});
  });
  window.addEventListener('scroll',updateBackToTop,{passive:true});
  updateBackToTop();
}
var supportToggle=document.querySelector('.support-toggle');
var supportOptions=document.getElementById('support-options');
function setSupportOpen(open){
  if(!supportToggle||!supportOptions)return;
  supportToggle.setAttribute('aria-expanded',String(open));
  supportOptions.hidden=!open;
}
if(supportToggle&&supportOptions){
  supportToggle.addEventListener('click',function(){
    setSupportOpen(supportToggle.getAttribute('aria-expanded')!=='true');
  });
  document.addEventListener('click',function(event){
    if(supportToggle.getAttribute('aria-expanded')==='true'&&!supportToggle.contains(event.target)&&!supportOptions.contains(event.target)){
      setSupportOpen(false);
    }
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'&&supportToggle.getAttribute('aria-expanded')==='true'){
      setSupportOpen(false);
      supportToggle.focus();
    }
  });
}
function setMenuOpen(open){
  if(!menuButton||!primaryNav)return;
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
  primaryNav.classList.toggle('is-open',open);
}
function route(){
  var h=(location.hash||'#home').slice(1);
  setMenuOpen(false);
  if(h==='give'||h==='work'){var target=document.getElementById(h);if(target)target.scrollIntoView()}else if(location.pathname.indexOf('index.html')>-1||location.pathname==='/'||location.pathname===''){window.scrollTo(0,0)}
}
window.addEventListener('hashchange',route);route();
if(menuButton&&primaryNav){
  menuButton.addEventListener('click',function(){
    setMenuOpen(menuButton.getAttribute('aria-expanded')!=='true');
  });
  primaryNav.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click',function(){setMenuOpen(false)});
  });
  document.addEventListener('click',function(event){
    if(menuButton.getAttribute('aria-expanded')==='true'&&!primaryNav.contains(event.target)&&!menuButton.contains(event.target)){
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape')setMenuOpen(false);
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth>760)setMenuOpen(false);
  });
}
var storyHero=document.querySelector('.story-hero');
if(storyHero&&storyHero.querySelectorAll('.story-hero-slide').length){
  var storySlides=[
    'IMG-20261114-WA0152.jpg',
    'IMG-20261114-WA0137.jpg',
    'IMG-20261114-WA0128.jpg',
    'IMG-20261114-WA0143.jpg'
  ];
  var slideLayers=storyHero.querySelectorAll('.story-hero-slide');
  var activeSlide=0;
  var activeImage=0;
  slideLayers[activeSlide].style.backgroundImage='url("images/'+storySlides[activeImage]+'")';
  slideLayers[activeSlide].classList.add('is-active');
  window.setInterval(function(){
    var nextImage=(activeImage+1)%storySlides.length;
    var nextSlide=(activeSlide+1)%slideLayers.length;
    var imagePath='images/'+storySlides[nextImage];
    var preload=new Image();
    preload.onload=function(){
      slideLayers[nextSlide].style.backgroundImage='url("'+imagePath+'")';
      slideLayers[nextSlide].classList.add('is-active');
      slideLayers[activeSlide].classList.remove('is-active');
      activeSlide=nextSlide;
      activeImage=nextImage;
    };
    preload.src=imagePath;
  },5500);
}
var paymentOptions=document.querySelectorAll('.payment-option');
var paymentMessage=document.getElementById('payment-msg');
var paymentMessageEnglish='Select a payment method to continue.';
function translate(text){
  return window.SadaqahLanguage?window.SadaqahLanguage.translate(text):text;
}
function setPaymentMessage(text){
  paymentMessageEnglish=text;
  if(paymentMessage)paymentMessage.textContent=translate(text);
}
var giftConfigurator=document.getElementById('monthly-gift-form');
if(giftConfigurator){
  var giftSummaryProgram=document.getElementById('gift-summary-program');
  var giftSummaryDescription=document.getElementById('gift-summary-description');
  var giftSummaryAmount=document.getElementById('gift-summary-amount');
  var giftSummaryFrequency=document.getElementById('gift-summary-frequency');
  var givingPaymentStep=document.getElementById('giving-payment-step');
  var programStep=document.getElementById('program-step');
  var detailsStep=document.getElementById('gift-details-step');
  var frequencyStep=document.getElementById('gift-frequency-step');
  var selectedProgram=null;
  var amountInput=document.getElementById('gift-amount-input');
  var continueToDetails=document.getElementById('continue-to-details');
  var continueToFrequency=document.getElementById('continue-to-frequency');
  var continueToPayment=document.getElementById('continue-to-payment');
  var giftFormFeedback=document.getElementById('gift-form-feedback');
  var frequencyInputs=giftConfigurator.querySelectorAll('input[name="gift_frequency"]');
  var programButtons=giftConfigurator.querySelectorAll('.program-option');

  var requestedProgram=new URLSearchParams(window.location.search).get('program');
  var initialProgram=Array.from(programButtons).find(function(button){
    return button.dataset.program===requestedProgram;
  })||programButtons[0];
  if(initialProgram){
    selectedProgram=initialProgram.dataset.program;
    amountInput.value=initialProgram.dataset.amount||'2';
  }

  function updateMonthlyGift(){
    if(giftFormFeedback){
      giftFormFeedback.textContent='';
      giftFormFeedback.hidden=true;
    }
    var amount=Number(amountInput.value);
    var selectedFrequency=giftConfigurator.querySelector('input[name="gift_frequency"]:checked');
    var frequency=selectedFrequency?selectedFrequency.value:'Monthly';
    var formatter=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
    var selectedButton=Array.from(programButtons).find(function(button){
      return button.dataset.program===selectedProgram;
    });
    var description=selectedButton?selectedButton.querySelector('small').textContent:'';

    programButtons.forEach(function(button){
      var isSelected=button.dataset.program===selectedProgram;
      button.classList.toggle('is-selected',isSelected);
      button.setAttribute('aria-pressed',String(isSelected));
    });
    giftConfigurator.querySelectorAll('.frequency-option').forEach(function(option){
      option.classList.toggle('is-selected',option.querySelector('input').checked);
    });

    if(giftSummaryProgram)giftSummaryProgram.textContent=selectedProgram?translate(selectedProgram):translate('Select a program');
    if(giftSummaryDescription)giftSummaryDescription.textContent=translate(description);
    if(giftSummaryFrequency)giftSummaryFrequency.textContent=translate(
      frequency==='Monthly'?'YOUR MONTHLY GIFT':'YOUR ONE-TIME GIFT'
    );
    if(giftSummaryAmount){
      giftSummaryAmount.textContent=Number.isFinite(amount)&&amount>=1
        ?formatter.format(amount)+(frequency==='Monthly'?'/month':'')
        :translate('Enter a valid amount');
    }

    document.querySelectorAll('.donation-form').forEach(function(form){
      form.elements.program.value=selectedProgram||'';
      form.elements.amount.value=Number.isFinite(amount)&&amount>=1?String(amount):'';
      if(form.elements.frequency)form.elements.frequency.value=frequency;
    });
    return amount;
  }

  programButtons.forEach(function(button){
    button.addEventListener('click',function(){
      selectedProgram=button.dataset.program;
      amountInput.value=button.dataset.amount||'2';
      updateMonthlyGift();
    });
  });
  amountInput.addEventListener('input',updateMonthlyGift);
  frequencyInputs.forEach(function(input){
    input.addEventListener('change',updateMonthlyGift);
  });

  updateMonthlyGift();
  if(window.location.hash === '#monthly-gift-form'){
    window.requestAnimationFrame(function(){
      giftConfigurator.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  document.addEventListener('sadaqah:languagechange',updateMonthlyGift);
  continueToDetails.addEventListener('click',function(){
    if(!selectedProgram){
      giftFormFeedback.textContent='Select a program before continuing.';
      giftFormFeedback.hidden=false;
      giftFormFeedback.focus();
      return;
    }
    programStep.hidden=true;
    detailsStep.hidden=false;
    detailsStep.scrollIntoView({behavior:'smooth',block:'nearest'});
    amountInput.focus();
  });
  document.getElementById('back-to-program').addEventListener('click',function(){
    detailsStep.hidden=true;
    programStep.hidden=false;
    programStep.scrollIntoView({behavior:'smooth',block:'nearest'});
    var selectedButton=Array.from(programButtons).find(function(button){
      return button.dataset.program===selectedProgram;
    });
    if(selectedButton)selectedButton.focus();
  });
  continueToFrequency.addEventListener('click',function(){
    var amount=updateMonthlyGift();
    if(!Number.isFinite(amount)||amount<1){
      giftFormFeedback.textContent='Enter a donation amount of at least £1.';
      giftFormFeedback.hidden=false;
      amountInput.focus();
      return;
    }
    giftFormFeedback.hidden=true;
    detailsStep.hidden=true;
    frequencyStep.hidden=false;
    frequencyStep.scrollIntoView({behavior:'smooth',block:'nearest'});
    var selectedFrequency=giftConfigurator.querySelector('input[name="gift_frequency"]:checked');
    if(selectedFrequency)selectedFrequency.focus();
  });
  document.getElementById('back-to-amount').addEventListener('click',function(){
    frequencyStep.hidden=true;
    detailsStep.hidden=false;
    detailsStep.scrollIntoView({behavior:'smooth',block:'nearest'});
    amountInput.focus();
  });
  continueToPayment.addEventListener('click',function(){
    updateMonthlyGift();
    giftFormFeedback.hidden=true;
    frequencyStep.hidden=true;
    givingPaymentStep.hidden=false;
    setPaymentMessage('Payment processing is not connected yet. Contact us to arrange your donation.');
    var firstOption=givingPaymentStep.querySelector('.payment-option');
    if(firstOption)firstOption.focus();
  });
  document.getElementById('back-to-frequency').addEventListener('click',function(){
    givingPaymentStep.hidden=true;
    frequencyStep.hidden=false;
    frequencyStep.scrollIntoView({behavior:'smooth',block:'nearest'});
    continueToPayment.focus();
  });
}
document.addEventListener('sadaqah:languagechange',function(){
  setPaymentMessage(paymentMessageEnglish);
});
paymentOptions.forEach(function(option){
  option.addEventListener('click',function(){
    var panelId=option.getAttribute('aria-controls');
    var willOpen=option.getAttribute('aria-expanded')!== 'true';
    paymentOptions.forEach(function(button){
      button.setAttribute('aria-expanded','false');
      button.querySelector('.payment-chevron').textContent='+';
      var panel=document.getElementById(button.getAttribute('aria-controls'));
      if(panel)panel.hidden=true;
    });
    if(willOpen){
      option.setAttribute('aria-expanded','true');
      option.querySelector('.payment-chevron').textContent='-';
      var panel=document.getElementById(panelId);
      if(panel){
        panel.hidden=false;
        var firstInput=panel.querySelector('input:not([type="hidden"]):not([readonly])');
        if(firstInput)firstInput.focus();
      }
      setPaymentMessage('Payment processing is not connected yet. Contact us to arrange your donation.');
    }
  });
});
document.querySelectorAll('.donation-form').forEach(function(form){
  form.addEventListener('submit',function(event){
    event.preventDefault();
    var amount=form.elements.amount.value;
    if(!amount||parseFloat(amount)<1){
      setPaymentMessage('Enter a donation amount of at least 1.');
      return;
    }
    var method=form.dataset.method;
    var body=[
      'Name: '+String(form.elements.name.value||'').trim(),
      'Contact: '+String((form.elements.email&&form.elements.email.value)||(form.elements.phone&&form.elements.phone.value)||'').trim(),
      'Programme: '+String(form.elements.program.value||'').trim(),
      'Donation amount: £'+String(amount),
      'Frequency: '+String(form.elements.frequency.value||'Once'),
      'Preferred arrangement: '+method
    ].join('\n');
    window.location.href='mailto:sadaqahinitiativefoundation@gmail.com?subject='+
      encodeURIComponent('Request for donation instructions')+'&body='+encodeURIComponent(body);
  });
});
document.querySelectorAll('[data-contact-form]').forEach(function(form){
  form.addEventListener('submit',function(event){
    event.preventDefault();
    var formData=new FormData(form);
    var subject=String(formData.get('subject')||'Website enquiry').trim();
    var body=[
      'Name: '+String(formData.get('name')||'').trim(),
      'Email: '+String(formData.get('email')||'').trim(),
      '',
      String(formData.get('message')||'').trim()
    ].join('\n');
    window.location.href='mailto:sadaqahinitiativefoundation@gmail.com?subject='+
      encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
});
var canonicalLink=document.querySelector('link[rel="canonical"]');
if(canonicalLink){
  var canonicalUrl=canonicalLink.href;
  document.querySelectorAll('a[href^="https://wa.me/?text="]').forEach(function(link){
    link.href='https://wa.me/?text='+encodeURIComponent(document.title+' '+canonicalUrl);
  });
  document.querySelectorAll('a[href^="https://www.facebook.com/sharer/sharer.php?u="]').forEach(function(link){
    link.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(canonicalUrl);
  });
}
var timelineItems=document.querySelectorAll('.timeline-item');
if(timelineItems.length&&'IntersectionObserver' in window){
  // Reveal each timeline chapter once as it enters the viewport.
  var timelineObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        timelineObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.18});
  timelineItems.forEach(function(item){timelineObserver.observe(item)});
}else{
  timelineItems.forEach(function(item){item.classList.add('is-visible')});
}
})();
