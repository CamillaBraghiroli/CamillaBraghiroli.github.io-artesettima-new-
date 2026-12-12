function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
  /* sets the 'expires' value to the value of cookie_validity_in_days from now
    it is done in milliseconds
  */

  const d = new Date();
    
  let now = d.getTime()

  d.setTime(now + (cookie_validity_in_days * 24 * 60 * 60 * 1000));
    
  let expires = "expires=" + d.toUTCString();
    
  document.cookie = cookie_name + "=" + cookie_value + ";" + expires + ";path=/";

  console.log("ok, I'm setting:", cookie_name, "=", cookie_value);
}
  
function getCookie(cname) {
  /* if the cookie named cname exists then return its value, 
    else return ""
  */

  let name = cname + "=";
  
  // a list of cookies: ca[0] contains the first, ca[1] the second and so on
  let ca = document.cookie.split(';');
  
  // iterate over all cookies
  for(let i = 0; i < ca.length; i++) {
    
    // pick up the cookie
    let c = ca[i];
    
    // trim some extra space at the beginning
    while (c.charAt(0) == ' ') {
      // begin from position 1: we're chopping off the space in front
      c = c.substring(1);
    }
    
    // now, does the present cookie begin by name?
    if (c.indexOf(name) == 0) {

      // bingo, we found it, we return it to the caller
      return c.substring(name.length, c.length);
    }
  }
  
  // we couldn't find anything...
  return "";
}
  

function checkCookie() {
  /* if the newsletter_email exists already inside the cookie 
      then confirm the subscription to the returning user
  */

  console.log("Now, the available cookies are:", document.cookie);

  // is there a newsletter_email cookie already?
  let email = getCookie("newsletter_email");

  if (email != "") {
    // returning user: confirm they are already subscribed
    document.getElementById('newsletter_conferma').innerText = 'Sei già iscritto alla newsletter con ' + email + ', bentornato su Artesettima!';

    document.getElementById('newsletter_conferma').style.backgroundColor = "antiquewhite";

  } else {

    email = prompt("Iscriviti alla newsletter! Inserisci la tua email:", "");

    if (email != "" && email != null) {

      // this will be kept for 1 day
      setCookie("newsletter_email", email, 1);

      // experiment with cookies!
      let frequenza = prompt("Perfetto! Con che frequenza vuoi riceverla?", "Settimanale");
      setCookie("newsletter_frequenza", frequenza, 0.5);


      // new subscriber: show confirmation message
      document.getElementById('newsletter_conferma').innerText = 'Registrazione alla newsletter avvenuta con successo per ' + email + '!';

      document.getElementById('newsletter_conferma').style.backgroundColor = "antiquewhite";
    }
  }
}