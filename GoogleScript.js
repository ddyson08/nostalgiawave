//This is made to run inside Google Script, with the Youtube Search API
//Simply pasting the code will not work. You need to paste the code into Google Script, then deploy it, then copy the link to the deployment (ending in /exec), and finally paste it in the appropriate place in line 3375 of script.js
async function test(){
  console.log(doGet({parameter:{
    year: '01/01/2025 ~ 01/01/2026',
    creator: '',
    topic: 'no more parties'

  }}))
}
  

var replaceWord=false;
var lengthNumber = 0;
var apiNumber = 0;
var errorNumber = 0;
function yearFormat(year){
  var main = year.replace(/ /g,"").split("-");
  main = main[2]+"-"+main[0]+"-"+main[1];
  return main;
}
function searchYouTube(e, creator, topic, publishedAfter, publishedBefore) {
  Logger.log('uno');
 // if(e.parameter.token.includes("undefined")){
   // return "Error"
 // }
  Logger.log('dos');
  var API_KEY = ['AIzaSyBya7q0Z40yd0oQ5SZx7nK4pGtp95-LhDo','AIzaSyAmnKC7rCduElCzXVF3prKWZoTy3rEV_eo','AIzaSyApsiQx5s35aHxAUa7zmzSa_ymOx4mOoXg','AIzaSyBTNu2JJTOos7bTJZLrNcK_fEPCyhFKSxU','AIzaSyAuzj-Ra_0HM75gRwA5VEIGT-Z_krqaEqo'][apiNumber];
 
  var addedString = "";
  var removeExtra = "";
  var sortby = "relevance";
  if(creator.trim().length < 2 || topic.includes("tiktok")){
    sortby = "rating";
    addedString = addedString = " tiktok | "+topic+" "+creator.replace(/ /g,'')+"tiktok compilation| "+topic+" "+creator.replace(/ /g,'');
 lengthNumber = 1;
  }
  if(topic.includes("shorts")){
    addedString = "";
  }
  if(!topic.includes("gacha")){
    removeExtra+="-gacha";
  }
  topic = topic.replace("anitok","anime edit");
  Logger.log('tres');
  Logger.log((errorNumber > 0 && e.parameter.token!= "undefined" && e.parameter.token!= ""))
  if(errorNumber > 0 && (e.parameter.token.includes("undefined") || e.parameter.token.includes("null")) &&e.parameter.token!= ""){
    Logger.log('qua');
    addedString.replace("compilation","");
    lengthNumber = 1;
  }else{
    Logger.log('quatro');
    if(errorNumber == 2){
      
      var tempNumber = e.parameter.year.split('~');
      var tempNumber2 = tempNumber[0].split('/');
      tempNumber2[2]=parseFloat(tempNumber2[2])-1;
      tempNumber2=tempNumber2.join('/');
      tempNumber=[tempNumber2,tempNumber[1]].join('~');
      e.parameter.year = tempNumber;
      Logger.log(e)
      var tempNumber = e.parameter.year.split('~');
      var tempNumber2 = tempNumber[1].split('/');
      tempNumber2[2]=parseFloat(tempNumber2[2])+1;
      tempNumber2=tempNumber2.join('/');
      tempNumber=[tempNumber2,tempNumber[0]].join('~');
      e.parameter.year = tempNumber;
      Logger.log(e)
      
    }
    if(errorNumber == 3){
       var tempNumber = e.parameter.year.split('~');
      var tempNumber2 = tempNumber[0].split('/');
      tempNumber2[2]=parseFloat(tempNumber2[2])-1;
      tempNumber2=tempNumber2.join('/');
      tempNumber=[tempNumber2,tempNumber[1]].join('~');
      e.parameter.year = tempNumber;
      Logger.log(e)
      var tempNumber = e.parameter.year.split('~');
      var tempNumber2 = tempNumber[1].split('/');
      tempNumber2[2]=parseFloat(tempNumber2[2])+1;
      tempNumber2=tempNumber2.join('/');
      tempNumber=[tempNumber2,tempNumber[0]].join('~');
      e.parameter.year = tempNumber;
      Logger.log(e)
    }
    
  }
   if(errorNumber > 0){
    if(creator.trim().length > 2){
      }
      addedString = "tiktok | "+topic+" "+creator.replace(/ /g,'')+"tiktok compilation| "+topic+" "+creator.replace(/ /g,'');
    }
  var query =
  creator.replace(/ /g, '')  + " " + topic.replace("tiktok","") +"" + ""+ addedString;
if(errorNumber > 0){
  query = query.replace(/'/g, "");
  query=query.split('-')[0];
}
if(replaceWord){
  query=query.replace(/tiktok/g,'musical.ly')
}
Logger.log(query + "YEAH")

  const params = {
    part: "id,snippet",
    type: "video",
    videoDuration: ["any","any"][lengthNumber],
    maxResults: 50,
    publishedAfter: publishedAfter,
    publishedBefore: publishedBefore,
    q: query.trim(),
    videoSyndicated: true,
    videoEmbeddable: true,
    safeSearch: "moderate",
    order: sortby,
    key: API_KEY,
    pageToken: e.parameter.token.replace("undefined","").replace("null","")|| ""
  };
  Logger.log(params)

  const url = "https://www.googleapis.com/youtube/v3/search?" +
    Object.keys(params)
      .map(k => `${k}=${encodeURIComponent(params[k])}`)
      .join("&");

  const response = UrlFetchApp.fetch(url, {
    method: "get",
    muteHttpExceptions: true
  });

  return JSON.parse(response.getContentText());
}

function doGet(e) {
  if(!e.parameter.token){
    e.parameter.token="";
  }
  if(parseFloat(e.parameter.year.split('~')[0].split('/')[2])<2019 && errorNumber == 0){
    replaceWord = true;
  }
  var EPY = e.parameter.year.toLowerCase();
  var EPC = e.parameter.creator.toLowerCase().trim().replace(/%20/g,'-');
  Logger.log(EPC);
  var EPT = e.parameter.topic.toLowerCase().trim();
  if(EPC.trim() == "idk" || EPC.trim() == "none" || EPC.trim() == "all" || EPT.trim() == "everything"){
    EPC = "";
  }
   if(EPT.trim() == "idk" || EPT.trim() == "none" || EPT.trim() == "all" || EPT.trim() == "everything"){
    EPT = "";
  }
  if(EPC.toLowerCase().includes('-porn') || EPC.toLowerCase().includes('porn ')){
    EPC = 'Kanye West'
  }
  if(EPC.toLowerCase().includes('sex-')||EPC.toLowerCase().includes(' sex')){
    EPC = 'Young Thug';
  }
   if(EPC.toLowerCase().includes('xvideos-')||EPC.toLowerCase().includes(' xvideos')){
    EPC = 'Ken Carson';
  }
   if(EPC.toLowerCase().includes('fetish-')||EPC.toLowerCase().includes(' fetish')){
    EPC = 'Childish Gambino';
  }
  if(EPT.toLowerCase().includes(' porn') || EPT.toLowerCase().includes('porn ')){
    EPT = 'Kanye West'
  }
  if(EPT.toLowerCase().includes('sex ')||EPT.toLowerCase().includes(' sex')){
    EPT = 'Young Thug';
  }
   if(EPT.toLowerCase().includes('xvideos ')||EPT.toLowerCase().includes(' xvideos')){
    EPT = 'Ken Carson';
  }
   if(EPT.toLowerCase().includes('fetish ')||EPT.toLowerCase().includes(' fetish')){
    EPT = 'Childish Gambino';
  }
 var getFromNet = true;
 var pa = EPY.split('~')[0];
var pb = EPY.split('~')[1];
var tempSwitch;
console.log([(parseFloat(pb.split('/')[0]) + parseFloat(pb.split('/')[2])),(parseFloat(pa.split('/')[0]) + parseFloat(pa.split('/')[2])),((parseFloat(pb.split('/')[0]) + parseFloat(pb.split('/')[2])) < (parseFloat(pa.split('/')[0]) + parseFloat(pa.split('/')[2])))])
if((parseFloat(pb.split('/')[0]) + parseFloat(pb.split('/')[2])) < (parseFloat(pa.split('/')[0]) + parseFloat(pa.split('/')[2]))){
  EPY = [pb,pa].join('~');
}
EPT = EPT.replace(/\bany\b/g,'');
EPC = EPC.replace(/\bany\b/g,'');
EPT = EPT.replace(/\ball\b/g,'');
EPC = EPC.replace(/\ball\b/g,'');
EPT = EPT.replace(/\bnone\b/g,'');
EPC = EPC.replace(/\bnone\b/g,'');
EPC = EPC.replace(/\banyone\b/g, '')
EPT = EPT.replace(/\banything\b/g,'')
EPC = EPC.replace(/\bforgot\b/g,'')
EPT = EPT.replace(/\bforgot\b/g,'')
EPT = EPT.replace(/\bidk\b/g,'')
EPC = EPC.replace(/\bidk\b/g,'')
EPC = EPC.toLowerCase().replace("tiktok","")
EPT = EPT.toLowerCase().replace("tiktok","")
EPT = EPT.split(',')[0]
EPC = EPC.split(',')[0]
EPC = EPC.replace('@','');
EPT = EPT.replace('@','');
    var userEnc = EPY+EPC+EPT+e.parameter.token;
    var noti="";
try{
  if(errorNumber > 0){
    Logger.log('en')
    noti="iiiiooo"
    throw("e")
  }
  var allInfo = DriveApp.getFilesByName(noti+'NST-cache_'+userEnc).next().getBlob().getDataAsString().split('😀').join(' ~ ');
  Logger.log(allInfo);
}
catch{
  Logger.log('restart');
  var allInfo = "";

  const year = decodeURIComponent(EPY);
  const creator = decodeURIComponent(EPC);
  const topic = decodeURIComponent(EPT);
  const publishedAfter =
    `${yearFormat(year.split('~')[0].replace(/\//g, '-'))}T00:00:00Z`;
  const publishedBefore =
    `${yearFormat(year.split('~')[1].replace(/\//g, '-'))}T23:59:59Z`;
//return creator + " " + topic +" | "+ creator + " " + topic + " tiktok"+" | "+ creator.replace(/ /g,'') + " " + topic + " "+" | "+ creator.replace(/ /g,'') + " " + topic + " tiktok"
  let results;
  try {
    results = searchYouTube(e, creator, topic, publishedAfter, publishedBefore);
  } catch (err) {
    return "00000" + err
  }

  // SAFETY CHECK
  Logger.log('yes'+results);
  if (results.error && (results.error.code === 403 || results.error.code === 400)) {
    Logger.log('ye');
    apiNumber++;

    if (apiNumber >= 5) {
      return ContentService
        .createTextOutput("Error: All API keys exhausted")
        .setMimeType(ContentService.MimeType.TEXT);
    }

    return doGet(e); // IMPORTANT: return the recursive call
  }

  // Reset key index after success
  apiNumber = 0;

  // Add URLs
  var totalNumb = 0;
  results.items.forEach(item => {
    if (!item.id || !item.id.videoId) return;
    Logger.log(item.snippet.title);
    const url = item.id.videoId;
    totalNumb+=1;
    Logger.log(totalNumb);
    if(item.snippet.title.includes("cover") ||item.snippet.title.includes("sex") || item.snippet.title.includes("🍑") || item.snippet.title.includes("🍒") || item.snippet.title.includes("🍆") || item.snippet.title.includes("🍇") || item.snippet.title.includes("porn") ||item.snippet.title.includes("fetish") || item.snippet.channelTitle.toLowerCase().includes("VEVO")||item.snippet.description.includes("released on")){

    }else{
    allInfo += url + " ~ ";
    }
  });
  if(totalNumb < 1){
    errorNumber += 1;
  }else{
    errorNumber = 0;
  }
  if(errorNumber > 0 && errorNumber <4){
     Logger.log('redid 0000000000000000000000'+errorNumber)
    return doGet(e);
   
  }

  // ADD PAGINATION TOKEN
  const nextToken = results.nextPageToken || undefined;
  allInfo += "\nNEXT_TOKEN: " + nextToken;
  try{
    var dir = DriveApp.getFoldersByName('nst_Cache').next();
    dir.createFile('NST-cache_'+userEnc, allInfo.replace(/ ~ /g, '😀'));
    
  }catch(e){
    Logger.log(e);
  }
}
try{
 // UrlFetchApp.fetch('https://script.google.com/macros/s/AKfycbweAHd0akg41fbzVt6fH_ij-emyzSaPqJMozEdyJQQoroq8PRizEQ4nlxo3ZG_veEI5fw/exec?year='+EPY+'&topic='+EPT+'&creator='+EPC+'&token='+e.parameter.token);
           }catch(e){
  Logger.log(e);
}
  //return allInfo;
  return ContentService.createTextOutput(allInfo).setMimeType(ContentService.MimeType.TEXT);
}