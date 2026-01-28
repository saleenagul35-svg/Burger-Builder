
document.getElementById('signUpBtn').style.pointerEvents = 'none';
document.getElementById('Ordersbtn').style.pointerEvents = 'none';

let firstPage = document.getElementById("firstPage");
let burgermade = document.getElementById("burgermade");
let secondPage = document.getElementById("secondPage");
let thirdPage = document.getElementById("thirdPage");
let fourthPage = document.getElementById("fourthPage");
let fifthPage = document.getElementById("fifthPage");

let navBtn1 = document.getElementById("navBtn1");

let navBtn2 = document.getElementById("navBtn2");

let navBtn3 = document.getElementById("navBtn3");

let navBtn4 = document.getElementById("navBtn4");
function addStylingToBtn1() {
    navBtn1.classList.add("navBtnStyling")
}
function removeStylingToBtn1() {
    navBtn1.classList.remove("navBtnStyling")
}
function addStylingToBtn2() {
    navBtn2.classList.add("navBtnStyling")
}
function removeStylingToBtn2() {
    navBtn2.classList.remove("navBtnStyling")
}
function addStylingToBtn3() {
    navBtn3.classList.add("navBtnStyling")
}
function removeStylingToBtn3() {
    navBtn3.classList.remove("navBtnStyling")
}
function addStylingToBtn4() {
    navBtn4.classList.add("navBtnStyling")
}
function removeStylingToBtn4() {
    navBtn4.classList.remove("navBtnStyling")
}

function hidePage23() {

    firstPage.style.display = "block";
    secondPage.style.display = "none";
    thirdPage.style.display = "none";

    burgermade.style.display = "block";
    fourthPage.style.display = "none";
    navBtn1.classList.add("navBtnStyling");
    navBtn3.classList.remove("navBtnStyling");
    // fifthPage.style.display = "none";
    // fifthPageCreation.style.display = ("none");
}
function hidePage1b3() {

    firstPage.style.display = "none";
    secondPage.style.display = "block";
    thirdPage.style.display = "none";
    burgermade.style.display = "none";
    fourthPage.style.display = "none";
    navBtn3.classList.add("navBtnStyling");
    navBtn1.classList.remove("navBtnStyling");

}
function hidePage1b23() {
    thirdPage.style.display = "none";
    firstPage.style.display = "none";
    secondPage.style.display = "none";
    burgermade.style.display = "none";
    fourthPage.style.display = "none";
    navBtn1.classList.remove("navBtnStyling");
    navBtn3.classList.remove("navBtnStyling");

}
function hidePage1b2() {
    thirdPage.style.setProperty("display", "block", "important")
    firstPage.style.display = "none";
    secondPage.style.display = "none";
    burgermade.style.display = "none";
    fourthPage.style.display = "none";

    navBtn1.classList.remove("navBtnStyling");
    navBtn3.classList.remove("navBtnStyling");
}
let burger;
let CongratsMsg1;
let CongratsMsg2;


let upperBun = document.getElementById("upperBun");



let middleText = document.getElementById("middleText");
let text = document.getElementById("text");

let Lettuce;
let Bacon;
let Cheese;
let Meat;
let LettuceCounter = 0;
let BaconCounter = 0;
let CheeseCounter = 0;
let MeatCounter = 0;


let EmailSubmissionCounter = 0;
function EmailSubmission(event) {
    EmailSubmissionCounter++;
    navBtn1.style.display = "block";
    navBtn2.style.display = "none";
    navBtn4.style.display = "block";
    navBtn3.style.display = "none";

    subBtn = document.getElementById("subBtn");
    email = document.getElementById("email");
    userEmail = email.value;
    password = document.getElementById("password");
    userPassword = password.value;
    localStorage.setItem("userEmail", userEmail)
    localStorage.setItem("userPassword", userPassword);

    hidePage23();
    event.preventDefault();
}

function addMoreLettuce() {
    Lettuce = document.createElement("div");
    Lettuce.id = "lettuceid";
    Lettuce.classList.add("lettuceStyle");
    text.innerHTML = "";
    middleText.appendChild(Lettuce);
    document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    document.getElementById('Ordersbtn').style.pointerEvents = 'auto';

    priceAdditionOfLettuce();
    finalPriceOfBurger();
    finalPriceforShowing();
    LettuceCounter++;
    OrderSummary();
    if (EmailSubmissionCounter == 0) {
        document.getElementById('signUpBtn').style.pointerEvents = 'none';
        document.getElementById('Ordersbtn').style.pointerEvents = 'none';
    }
}
function addMoreBacon() {
    Bacon = document.createElement("div");
    Bacon.id = "baconid";
    Bacon.classList.add("BaconStyle");
    text.innerHTML = "";
    middleText.appendChild(Bacon);
    document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    document.getElementById('Ordersbtn').style.pointerEvents = 'auto';

    priceAdditionOfBacon();
    finalPriceOfBurger();
    finalPriceforShowing();
    BaconCounter++;
    OrderSummary();
    // if (EmailSubmissionCounter > 0) {
    //     document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    //     document.getElementById('Ordersbtn').style.pointerEvents = 'auto';
    // }
}
function addMoreCheese() {
    Cheese = document.createElement("div");
    Cheese.id = "cheeseid";
    Cheese.classList.add("CheeseStyle");
    text.innerHTML = "";
    middleText.appendChild(Cheese);
    document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    document.getElementById('Ordersbtn').style.pointerEvents = 'auto';

    priceAdditionOfCheese();
    finalPriceOfBurger();
    finalPriceforShowing();
    CheeseCounter++;
    OrderSummary();
    // if (EmailSubmissionCounter > 0) {
    //     document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    //     document.getElementById('Ordersbtn').style.pointerEvents = 'auto';
    // }
}
function addMoreMeat() {
    Meat = document.createElement("div");
    Meat.id = "meatid";
    Meat.classList.add("MeatStyle");
    text.innerHTML = "";
    middleText.appendChild(Meat);
    document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    document.getElementById('Ordersbtn').style.pointerEvents = 'auto';

    priceAdditionOfMeat();
    finalPriceOfBurger();
    finalPriceforShowing();
    MeatCounter++;
    OrderSummary();
    // if (!EmailSubmissionCounter > 0) {
    //     document.getElementById('signUpBtn').style.pointerEvents = 'auto';
    //     document.getElementById('Ordersbtn').style.pointerEvents = 'auto';
    // }
}
let lettuce;
let bacon;
let cheese;
let meat;
function addLessLettuce() {
    lettuce = document.getElementById("lettuceid")
    middleText.removeChild(lettuce);
    priceCuttingOfLettuce();
    finalPriceforShowing();
    if (!LettuceCounter == 0) {
        LettuceCounter--;
    };

    OrderSummary();
    childChecking();
    if (MeatCounter == 0 && CheeseCounter == 0 && BaconCounter == 0 && LettuceCounter == 0) {
        document.getElementById('Ordersbtn').style.pointerEvents = 'none';
    }
}
function addLessBacon() {
    bacon = document.getElementById("baconid")
    middleText.removeChild(bacon);
    priceCuttingOfBacon();
    finalPriceforShowing();
    if (!BaconCounter == 0) {
        BaconCounter--;
    };

    OrderSummary();
    childChecking();
    if (MeatCounter == 0 && CheeseCounter == 0 && BaconCounter == 0 && LettuceCounter == 0) {
        document.getElementById('Ordersbtn').style.pointerEvents = 'none';
    }
}
function addLessCheese() {
    cheese = document.getElementById("cheeseid")
    middleText.removeChild(cheese);
    priceCuttingOfCheese();
    finalPriceforShowing();
    if (!CheeseCounter == 0) {
        CheeseCounter--;
    };

    OrderSummary();
    childChecking();
    if (MeatCounter == 0 && CheeseCounter == 0 && BaconCounter == 0 && LettuceCounter == 0) {
        document.getElementById('Ordersbtn').style.pointerEvents = 'none';
    }
}
function addLessMeat() {
    meat = document.getElementById("meatid")
    middleText.removeChild(meat);
    priceCuttingOfMeat();
    finalPriceforShowing();
    if (!MeatCounter == 0) {
        MeatCounter--;
    };

    OrderSummary();
    childChecking();
    if (MeatCounter == 0 && CheeseCounter == 0 && BaconCounter == 0 && LettuceCounter == 0) {
        document.getElementById('Ordersbtn').style.pointerEvents = 'none';
    }
}


let price = document.getElementById("price");

let basicPrice = 3;
let LettucePrice = 1;
let BaconPrice = 1;
let CheesePrice = 1.5;
let MeatPrice = 1.5;
let newPriceOfLettuce = 0;
let newPriceOfBacon = 0;
let newPriceOfCheese = 0;
let newPriceOfMeat = 0;
let newlessPriceOfLettuce = 0;
let newlessPriceOfBacon = 0;
let newlessPriceOfCheese = 0;
let newlessPriceOfMeat = 0;
let finalPrice;


function priceAdditionOfLettuce() {
    newPriceOfLettuce += LettucePrice;
}

function priceAdditionOfBacon() {
    newPriceOfBacon += BaconPrice;
}

function priceAdditionOfCheese() {
    newPriceOfCheese += CheesePrice;
}
function priceAdditionOfMeat() {
    newPriceOfMeat += MeatPrice;

}

// price reducing functions

function priceCuttingOfLettuce() {
    finalPrice -= LettucePrice;
    newPriceOfLettuce -= LettucePrice;
}

function priceCuttingOfBacon() {
    finalPrice -= BaconPrice;
    newPriceOfBacon -= BaconPrice;
}

function priceCuttingOfCheese() {
    finalPrice -= CheesePrice;
    newPriceOfCheese -= CheesePrice;
}

function priceCuttingOfMeat() {
    finalPrice -= MeatPrice;
    newPriceOfMeat -= MeatPrice;

}

function finalPriceOfBurger() {
    finalPrice = basicPrice + newPriceOfLettuce + newPriceOfBacon + newPriceOfCheese + newPriceOfMeat;

    // finalPrice += LettucePrice * LettuceCounter;
    // finalPrice += BaconPrice * BaconCounter;
    // finalPrice += CheesePrice * CheeseCounter;
    // finalPrice += MeatPrice * MeatCounter;
    // return finalPrice;

}



function finalPriceforShowing() {
    price.innerHTML = "";
    price.innerHTML = "Current price: $" + finalPrice;

}



let subBtn;
let email;
let userEmail
let password;
let userPassword
console.log(userEmail);



function hidePagebtns() {
    navBtn2.style.display = "none";
    navBtn4.style.display = "none";
    navBtn1.style.display = "block";
    navBtn3.style.display = "block";
}


// order summary page

function OrderSummary() {
    let addedLettuce = document.getElementById("addedLettuce");
    let addedBacon = document.getElementById("addedBacon");
    let addedCheese = document.getElementById("addedCheese");
    let addedMeat = document.getElementById("addedMeat");
    addedLettuce.innerHTML = "lettuce: " + LettuceCounter;
    addedBacon.innerHTML = "bacon: " + BaconCounter;
    addedCheese.innerHTML = "cheese: " + CheeseCounter;
    addedMeat.innerHTML = "meat: " + MeatCounter;
    let calulatedPrice = document.getElementById("finalPricecalculated");
    calulatedPrice.innerHTML = "Total Price: $" + finalPrice;
    calulatedPrice.style.fontWeight = "bold";
    fifthPage.style.display = ("none");
};

let cntnBtn;
let CnclBtn;
function finalOrderedBurger() {
    burgermade.style.setProperty("display", "block", "important");
    burgermade.style.display = "block";
    firstPage.style.display = "none";
    secondPage.style.display = "none";
    thirdPage.style.display = "none";

    CnclBtn = document.createElement("button");
    CnclBtn.id = "CnclBtnId";
    CnclBtn.classList.add("mutualMaroonBtnClass");
    CnclBtn.innerHTML = "Cancel";
    burgermade.appendChild(CnclBtn);
    CnclBtn.id = "CnclBtnId";
    cntnBtn = document.createElement("button");
    cntnBtn.id = "cntnBtnId";
    cntnBtn.classList.add("mutualGreenBtnClass");
    cntnBtn.innerHTML = "Continue";
    burgermade.appendChild(cntnBtn);

    CongratsMsg1 = document.createElement("div");
    CongratsMsg1.innerHTML = "We hope it tastes well!";
    CongratsMsg1.style.fontSize = "2rem";
    CongratsMsg1.style.fontWeight = "bolder";
    CongratsMsg1.id = "CongratsMsg1Id";
    burgermade.insertBefore(CongratsMsg1, upperBun);


    let cntnBtnId = document.getElementById("cntnBtnId");
    cntnBtnId.addEventListener("click", () => {

        burgermade.style.display = ("none");

        fourthPage.style.display = ("block");
        fifthPage.style.display = ("none");
    })
    let CnclBtnId = document.getElementById("CnclBtnId");
    CnclBtnId.addEventListener("click", () => {

        fourthPage.style.display = ("none");
        burgermade.removeChild(cntnBtn);
        burgermade.removeChild(CnclBtn);
        burgermade.removeChild(CongratsMsg1);
        TextMessage = document.createElement("p");
        TextMessage.innerHTML = "No Ingredients Added";
        TextMessage.id = "2ndTextMessage";
        TextMessage.classList.add("TextMessage");
        middleText.replaceChildren(TextMessage);
        burgermade.style.display = ("block");
        firstPage.style.display = ("block");
        price.innerHTML = "";
        price.innerHTML = "Current price: $3.00";
        fifthPage.style.display = ("none");


    })



}

let Orderbtn2 = document.getElementById("Orderbtn2");
Orderbtn2.addEventListener("click", (event) => {

    navBtn2.style.display = "block";
    firstPage.style.display = "block";
    burgermade.style.display = "block";
    fourthPage.style.display = ("none");
    burgermade.removeChild(cntnBtn);
    burgermade.removeChild(CnclBtn);
    burgermade.removeChild(CongratsMsg1);

    text.innerHTML = "No Ingredients Added";

    middleText.replaceChildren(text);
    price.innerHTML = "";
    price.innerHTML = "Current price: $3.00";
    createPage5();


    event.preventDefault();

})

function createPage5() {


    let fifthPageCreation = document.createElement("section");
    fifthPageCreation.id = "fifthPage";
    fifthPageCreation.classList.add("fifthPageClass");
    // fifthPageCreation.classList.toogle("hidden");


    let receiptListCreation = document.createElement("ul");
    receiptListCreation.id = "receiptList";
    receiptListCreation.classList.add("receiptListClass");

    let IngredientsCreation = document.createElement("li");
    IngredientsCreation.id = "Ingredients";
    IngredientsCreation.classList.add("IngredientsClass");

    let receiptLettuceCreation = document.createElement("li");
    receiptLettuceCreation.id = "receiptLettuce";
    receiptLettuceCreation.classList.add("mutualClassOfReceipt");

    let receiptBaconCreation = document.createElement("li");
    receiptBaconCreation.id = "receiptBacon";
    receiptBaconCreation.classList.add("mutualClassOfReceipt");

    let receiptCheeseCreation = document.createElement("li");
    receiptCheeseCreation.id = "receiptCheese";
    receiptCheeseCreation.classList.add("mutualClassOfReceipt");

    let receiptMeatCreation = document.createElement("li");
    receiptMeatCreation.id = "receiptMeat";
    receiptMeatCreation.classList.add("mutualClassOfReceipt");

    let finalPriceReceitCreation = document.createElement("div");
    finalPriceReceitCreation.id = "finalPriceReceit";
    finalPriceReceitCreation.classList.add("finalPriceReceitClass");


    document.body.appendChild(fifthPageCreation);
    fifthPageCreation.appendChild(receiptListCreation);


    receiptListCreation.appendChild(IngredientsCreation);
    receiptListCreation.appendChild(receiptLettuceCreation);
    receiptListCreation.appendChild(receiptBaconCreation);
    receiptListCreation.appendChild(receiptCheeseCreation);
    receiptListCreation.appendChild(receiptMeatCreation);
    fifthPageCreation.appendChild(finalPriceReceitCreation);


    IngredientsCreation.innerHTML = "Ingredients: ";
    receiptLettuceCreation.innerHTML = "Lettuce (" + LettuceCounter + ")";
    receiptBaconCreation.innerHTML = "Bacon (" + BaconCounter + ")";
    receiptCheeseCreation.innerHTML = "Cheese (" + CheeseCounter + ")";
    receiptMeatCreation.innerHTML = "Meat (" + MeatCounter + ")";
    finalPriceReceitCreation.innerHTML = "Price: USD " + finalPrice;

    newPriceOfLettuce = 0;
    newPriceOfBacon = 0;
    newPriceOfCheese = 0;
    newPriceOfMeat = 0;

};
function displayPage5() {
    thirdPage.style.display = "none";
    firstPage.style.display = "none";
    secondPage.style.display = "none";
    burgermade.style.display = "none";
    fourthPage.style.display = "none";
    navBtn1.classList.remove("navBtnStyling");
    navBtn3.classList.remove("navBtnStyling");

    fifthPageCreation.classList.toggle("hidden");
}
