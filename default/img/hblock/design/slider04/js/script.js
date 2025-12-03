

$(window).resize(function(){ 
if (window.innerWidth > 768) { // �ㅻ컮�댁뒪 �ш린媛� 480�댁긽�쇰븣

var swiper = new Swiper(".mySwiper", {
        autoHeight: true,
		/*autoplay: {
		    delay: 5000,
			disableOnInteraction: false 
		 },
		speed:1000,*/
        slidesPerView: 3.5,
        spaceBetween: 60,       
        scrollbar: {
        el: '.swiper-scrollbar',
          },
      });
      

} else {

var swiper = new Swiper(".mySwiper", {
        autoHeight: true,
		/*autoplay: {
		    delay: 5000,
			disableOnInteraction: false 
		 },
		speed:1000,*/
        slidesPerView: 1.5,
        spaceBetween: 20,       
        scrollbar: {
        el: '.swiper-scrollbar',
          },
      });
       
} 
}).resize(); 