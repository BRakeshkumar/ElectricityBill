function btnFindOnclick(){
    var pr = 0, cr=0, nr=0;
    pr = uToInt(numpr.value);
    cr = uToInt(numcr.value);
    nr = uToInt(numnr.value);
    if(cr<pr || cr<0 || pr<0 || pr>cr){
        alert("Input value is invalid");
        location.href="eb001.html";
    }
    else{
     nr = cr -pr;
     numnr.value = nr;
    }
var cuu100 =0, cuu200 =0,cuu400=0, cua400=0;
var puau100 =0, puau200=0, puau400=0, puaa400=0;
var cuau100=0, cuau200=0, cuau400=0, cuaa400=0;
var mc=0, tip=0, tia=0, np=0;
var cc= tbxcc.value;
if(nr >400){
    cuu100 =100;
    cuu200 = 100;
    cuu400 =200;
    cua400 = nr - 400;
}
else if(nr > 200){
    cuu100 =100;
    cuu200 =100;
    cuu400 = nr - 200;
}
else if(nr >100){
    cuu100 =100;
    cuu200 = nr -100;
}
else if(nr >0){
    cuu100 = nr;
}

numcuu100.value = cuu100.toFixed(2);
numcuu200.value = cuu200.toFixed(2);
numcuu400.value = cuu400.toFixed(2);
numcua400.value = cua400.toFixed(2);

if(tbxcc.value =="commercial" ){
    puau100 = 2.00;
    puau200 = 3.00;
    puau400 = 4.00;
    puaa400 = 5.00; 
    mc =200; tip = 2.00;
}
else if(tbxcc.value == "domestic"){
    puau100 = 1.00;
    puau200 = 1.50;
    puau400 = 2.00;
    puaa400 = 2.50;
    mc = 25; tip =1.50;
}
else if(tbxcc.value == "agriculture"){
    puau100 = 0.50;
    puau200 = 1.00;
    puau400 = 1.50;
    puaa400 = 2.00;
    mc = 12.50; tip = 1.00;
}
else{
    alert("Invalid Consumer Category");
}
numpuau100.value = puau100.toFixed(2);
numpuau200.value = puau200.toFixed(2);
numpuau400.value = puau400.toFixed(2);
numpuaa400.value = puaa400.toFixed(2);

// consumed unit amount

numcuau100.value = cuau100 = (puau100 * cuu100);
numcuau200.value = cuau200 = (puau200 * cuu200);
numcuau400.value = cuau400 = (puau400 * cuu400);
numcuaa400.value = cuaa400 = (puaa400 * cua400);

//tip and mc
numtip.value = tip.toFixed(2);
nummc.value = mc.toFixed(2);

//tia 
if(nr>400){
  numtia.value =  tia = (tip/100)*cuaa400;
}
else{
   numtia.value = tia =0;
}
numtia.value = tia.toFixed(2);

//np
if(nr>400){
  numnp.value = np  = cuau100 + cuau200 + cuau400 + cuaa400 + mc + tia;
}
else if(nr>200){
    numnp.value = np = cuau100 + cuau200 + cuau400 + mc;
}
else if(nr>100){
    numnp.value = np = cuau100 + cuau200 + mc;
}
else if(nr>0){
    numnp.value = np = cuau100 + mc;
}
numnp.value = np.toFixed(2);
}