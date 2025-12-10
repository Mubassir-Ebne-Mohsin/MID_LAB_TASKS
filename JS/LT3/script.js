const lightTheme = {
    bodyBg: "#ffffff",
    bodyText: "#000000",
    sectionBg: "#f2f2f2",
    borderColor: "#cccccc"
};

const darkTheme = {
    bodyBg: "#1e1e1e",
    bodyText: "#ffffff",
    sectionBg: "#2c2c2c",
    borderColor: "#444444"
    
};

const BtnThemeDark ={

    bodyBg: "#1e1e1e",
    bodyText: "#ffffff",
}

const BtnThemeLight={

    bodyBg: "#ffffff",
    bodyText: "#000000",


}


let isDark = false; 
let isBtnDark=true;
const themeBtn = document.getElementById("themeBtn");
const header = document.getElementById("header");
const content = document.getElementById("content");
const footer = document.getElementById("footer");



function applyBtnTheme(BtnTheme){

themeBtn.style.backgroundColor=BtnTheme.bodyBg;
themeBtn.style.color=BtnTheme.bodyText;


}
applyBtnTheme(BtnThemeDark);

themeBtn.addEventListener("click", function(){



if(isBtnDark){

    applyBtnTheme(BtnThemeLight);
    isBtnDark=false;
}
else{

        applyBtnTheme(BtnThemeDark);
        isBtnDark=true;
}


});


function applyTheme(theme) {
    document.body.style.backgroundColor = theme.bodyBg;
    document.body.style.color = theme.bodyText;

    header.style.backgroundColor = theme.sectionBg;
    header.style.color = theme.bodyText;

    content.style.backgroundColor = theme.sectionBg;
    content.style.color = theme.bodyText;

    footer.style.backgroundColor = theme.sectionBg;
    footer.style.color = theme.bodyText;

    document.body.style.borderColor = theme.borderColor;
}

themeBtn.addEventListener("click",function() {
    if (isDark) {
        applyTheme(lightTheme);
        themeBtn.textContent = "Switch to Dark Mode";
        isDark = false;
    } else {
        applyTheme(darkTheme);
        themeBtn.textContent = "Switch to Light Mode";
        isDark = true;
    }
});

applyTheme(lightTheme);
