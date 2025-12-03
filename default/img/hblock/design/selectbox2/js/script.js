$(".default_option").click(function(){
  $(this).parent().toggleClass("active");
})

/*$(".default_option").mouseover(function(){
  $(this).parent().toggleClass("active");
})

$(".select_wrap").mouseout(function(){
  $(".default_option").parent().toggleClass("active");
})*/


$(".select_ul li").click(function(){
  var currentele = $(this).html();
  $("").html(currentele);
  $(this).parents(".select_wrap").removeClass("active");
})