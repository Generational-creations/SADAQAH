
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
  var startMonthlyGift=document.getElementById('start-monthly-gift');
  var giftFormFeedback=document.getElementById('gift-form-feedback');
  var programAmountPicker=document.getElementById('program-amount-picker');
  var programAmountOptions=document.getElementById('program-amount-options');
  var frequencyPicker=giftConfigurator.querySelector('#gift-frequency-picker');
  var frequencyInputs=giftConfigurator.querySelectorAll('input[name="gift_frequency"]');
  var programAmounts={};

  giftConfigurator.querySelectorAll('.program-select-button').forEach(function(button){
    programAmounts[button.dataset.program]=button.dataset.amount||'2';
  });

  var requestedProgram=new URLSearchParams(window.location.search).get('program');
  if(requestedProgram){
    var requestedInput=Array.from(giftConfigurator.querySelectorAll('input[name="program"]')).find(function(input){
      return input.value===requestedProgram;
    });
    if(requestedInput){
      giftConfigurator.querySelectorAll('input[name="program"]').forEach(function(input){
        input.checked=input===requestedInput;
      });
    }
  }

  function getProgramAllocations(){
    return Array.from(giftConfigurator.querySelectorAll('input[name="program"]:checked')).map(function(input){
      return {
        program:input.value,
        amount:Number(programAmounts[input.value])
      };
    });
  }

  function updateProgramButtons(){
    giftConfigurator.querySelectorAll('.program-select-button').forEach(function(button){
      var selectedInput=Array.from(giftConfigurator.querySelectorAll('input[name="program"]')).find(function(input){
        return input.value===button.dataset.program;
      });
      var isSelected=!!(selectedInput&&selectedInput.checked);
      button.textContent=(isSelected?'Remove ':'Choose ')+button.dataset.program;
      button.setAttribute('aria-pressed',String(isSelected));
    });
  }

  function updateProgramAmounts(){
    var selectedInputs=Array.from(giftConfigurator.querySelectorAll('input[name="program"]:checked'));
    programAmountOptions.textContent='';
    programAmountPicker.hidden=selectedInputs.length===0;

    selectedInputs.forEach(function(programInput){
      var label=document.createElement('label');
      label.className='program-amount-option';
      var amountLabel=document.createElement('span');
      amountLabel.textContent='Amount for '+programInput.value+' (£)';

      var amountInput=document.createElement('input');
      amountInput.type='number';
      amountInput.name='program_amount';
      amountInput.min='1';
      amountInput.step='0.01';
      amountInput.inputMode='decimal';
      amountInput.value=programAmounts[programInput.value]||'2';
      amountInput.setAttribute('aria-label',amountLabel.textContent);
      amountInput.addEventListener('input',function(){
        programAmounts[programInput.value]=amountInput.value;
        updateMonthlyGift();
      });

      label.appendChild(amountLabel);
      label.appendChild(amountInput);
      programAmountOptions.appendChild(label);
    });
  }

  function updateMonthlyGift(){
    if(giftFormFeedback){
      giftFormFeedback.textContent='';
      giftFormFeedback.hidden=true;
    }
    var allocations=getProgramAllocations();
    var selectedFrequency=giftConfigurator.querySelector('input[name="gift_frequency"]:checked');
    var amountsValid=allocations.length>0&&allocations.every(function(allocation){
      return Number.isFinite(allocation.amount)&&allocation.amount>=1;
    });
    var amount=amountsValid?allocations.reduce(function(total,allocation){
      return total+allocation.amount;
    },0):NaN;
    var frequency=selectedFrequency?selectedFrequency.value:'Monthly';
    var program=allocations.map(function(allocation){
      return allocation.program;
    }).join(', ');
    var formatter=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
    var programDetails=allocations.map(function(allocation){
      var allocationAmount=Number.isFinite(allocation.amount)&&allocation.amount>=1
        ?formatter.format(allocation.amount)
        :'amount required';
      return allocation.program+': '+allocationAmount;
    }).join('; ');

    giftConfigurator.querySelectorAll('.program-option').forEach(function(option){
      option.classList.toggle('is-selected',option.querySelector('input').checked);
    });
    giftConfigurator.querySelectorAll('.frequency-option').forEach(function(option){
      option.classList.toggle('is-selected',option.querySelector('input').checked);
    });

    if(giftSummaryProgram)giftSummaryProgram.textContent=program?translate(program):translate('Select one or more programs');
    if(giftSummaryDescription)giftSummaryDescription.textContent=programDetails;
    if(giftSummaryFrequency)giftSummaryFrequency.textContent=translate(
      frequency==='Monthly'?'YOUR MONTHLY GIFT':'YOUR ONE-TIME GIFT'
    );
    if(giftSummaryAmount){
      giftSummaryAmount.textContent=Number.isFinite(amount)
        ?formatter.format(amount)+(frequency==='Monthly'?'/month':'')
        :translate(allocations.length?'Enter valid amounts':'Select a program');
    }

    document.querySelectorAll('.donation-form').forEach(function(form){
      form.elements.program.value=programDetails;
      form.elements.amount.value=Number.isFinite(amount)?String(amount):'';
      if(form.elements.frequency)form.elements.frequency.value=frequency;
    });
    return amount;
  }

  giftConfigurator.querySelectorAll('input[name="program"]').forEach(function(input){
    input.addEventListener('change',function(){
      updateProgramButtons();
      updateProgramAmounts();
      updateMonthlyGift();

      var selectedInputs=Array.from(giftConfigurator.querySelectorAll('input[name="program"]:checked'));
      if(!frequencyPicker)return;
      if(!selectedInputs.length){
        frequencyPicker.hidden=true;
        return;
      }

      var targetInput=input.checked?input:selectedInputs[0];
      var targetButton=targetInput.closest('.program-option').nextElementSibling;
      if(targetButton&&targetButton.classList.contains('program-select-button')){
        targetButton.insertAdjacentElement('afterend',frequencyPicker);
        frequencyPicker.hidden=false;
        frequencyPicker.scrollIntoView({behavior:'smooth',block:'center'});
      }
    });
  });
  giftConfigurator.querySelectorAll('.program-select-button').forEach(function(button){
    button.addEventListener('click',function(){
      var selectedInput=Array.from(giftConfigurator.querySelectorAll('input[name="program"]')).find(function(input){
        return input.value===button.dataset.program;
      });
      if(selectedInput)selectedInput.click();
    });
  });
  frequencyInputs.forEach(function(input){
    input.addEventListener('change',function(){
      updateMonthlyGift();
      if(frequencyPicker)frequencyPicker.hidden=true;
    });
  });

  updateProgramButtons();
  updateProgramAmounts();
  var initiallySelectedProgram=giftConfigurator.querySelector('input[name="program"]:checked');
  if(initiallySelectedProgram&&frequencyPicker){
    var initialProgramButton=initiallySelectedProgram.closest('.program-option').nextElementSibling;
    if(initialProgramButton&&initialProgramButton.classList.contains('program-select-button')){
      initialProgramButton.insertAdjacentElement('afterend',frequencyPicker);
      frequencyPicker.hidden=false;
    }
  }
  updateMonthlyGift();
  if(window.location.hash === '#monthly-gift-form'){
    window.requestAnimationFrame(function(){
      giftConfigurator.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  document.addEventListener('sadaqah:languagechange',updateMonthlyGift);
  startMonthlyGift.addEventListener('click',function(){
    var amount=updateMonthlyGift();
    var allocations=getProgramAllocations();
    if(!allocations.length){
      giftFormFeedback.textContent='Select at least one program before continuing.';
      giftFormFeedback.hidden=false;
      giftFormFeedback.focus();
      return;
    }
    var invalidAllocation=allocations.find(function(allocation){
      return !Number.isFinite(allocation.amount)||allocation.amount<1;
    });
    if(invalidAllocation){
      giftFormFeedback.textContent='Enter an amount of at least £1 for each selected program.';
      giftFormFeedback.hidden=false;
      var invalidAmountInput=Array.from(programAmountOptions.querySelectorAll('input[name="program_amount"]')).find(function(input){
        return input.getAttribute('aria-label')==='Amount for '+invalidAllocation.program+' (£)';
      });
      if(invalidAmountInput)invalidAmountInput.focus();
      return;
    }
    if(!Number.isFinite(amount)||amount<1){
      giftFormFeedback.textContent='Enter a valid donation amount.';
      giftFormFeedback.hidden=false;
      giftFormFeedback.focus();
      return;
    }
    giftFormFeedback.hidden=true;
    givingPaymentStep.hidden=false;
    startMonthlyGift.setAttribute('aria-expanded','true');
    setPaymentMessage('Payment processing is not connected yet. Contact us to arrange your donation.');
    var firstOption=givingPaymentStep.querySelector('.payment-option');
    if(firstOption)firstOption.focus();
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
