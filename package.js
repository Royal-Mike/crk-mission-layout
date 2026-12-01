const packages = [
    {
        name:"Daily Streak Gift",
        header:"Happy Holidays!",
        note:"This package is dedicated to those who play CrumbSeeker!<br>Complete all Daily Missions 7 days in a row to claim it!",
        footer:"Redeem this package by pinging <span class='discord_mention'>@royalmike</span> in <span class='discord_mention'>#crumb-talk</span> after you've completed the requirement.",
        background:"holidays/background0", cookie:"holidays/cookie0", currency:false, price:"FREE",
        colors:{
            header: "#93caf6",
            details:{
                header: "#6379c4c2", item:"#5881d0", image:"#2e426a"
            }
        },
        details:[
            {name:"Medals", image:"medal", count:7},
            {name:"Gold Medal", image:"gold_medal", count:1},
            {name:"Pass", image:"pass", count:1},
        ]
    },
    {
        name:"Holiday Package",
        header:"AMAZING Offer!",
        note:"Purchase this package with ONLY a Pass<br>and receive amazing value for the cost!",
        footer:"Purchase this package by using the <span class='discord_mention'>/pay</span> command in <span class='discord_mention'>#commands</span>.",
        notice:"2 per member (2/2)",
        background:"holidays/background1", cookie:"holidays/cookie1", currency:"pass", price:"1",
        colors:{
            header: "rgb(136, 255, 96)",
            details:{
                header: "#257b2fb5", item:"#327e42", image:"#183e20"
            }
        },
        details:[
            {name:"HyperCubes", image:"cube", count:2},
            {name:"Crumb Bytes", image:"byte", count:555555},
            {name:"Burning Badge+", image:"badge_plus", count:1},
        ]
    },
    {
        name:"Patreon Package",
        header:"Give Mike your support!",
        note:"Purchase this package if you want to support Mike directly<br>and receive benefits exclusive to Dungeon Movesets!",
        footer:"Obtain this package by buying it on RoyalMike's <span class='discord_mention'>Patreon</span>.<br>*Tokens can only be used for covering Movesets' Extra Charges.",
        notice:"3 per member (3/3)",
        background:"holidays/background3", cookie:"holidays/cookie3", currency:false, price:"$9.98",
        colors:{
            header: "#ff943cff",
            details:{
                header: "#e84e2796", item:"#c9885a", image:"#795237"
            }
        },
        details:[
            {name:"V.S.C.s", image:"vsc", count:3},
            {name:"Talent Shapings", image:"ts", count:3},
            {name:"Mystic Flourishes", image:"mf", count:3},
            {name:"Tokens*", image:"token", count:300},
            {separator:true, label:"OR"},
            {name:"Super Virtualizer", image:"vs", count:1},
        ]
    },
    {
        name:"Artistic Package",
        header:"Bribing always wins!",
        note:"The Fan-Art Box has returned, and so is this package!<br>Draw some fan-arts and receive amazing rewards!",
        footer:"Obtain this package by submitting to the <span class='discord_mention'>Fan-Art Box</span> 3 times.",
        notice:"3 per member (3/3)",
        background:"holidays/background2", cookie:"holidays/cookie2", currency:"method4", price:"3",
        colors:{
            header: "rgb(197, 157, 219)",
            details:{
                header: "#9550b59c", item:"#a888c9", image:"#634f75"
            }
        },
        details:[
            {separator:true, label:"PICK ANY 2"},
            {name:"Gold Shop Pass", image:"gold_pass", count:1},
            {name:"DarkCube", image:"darkcube", count:1},
            {name:"Friend Mirror", image:"mirror", count:1}
        ]
    },
    // {
    //     name:"Oldbie Discount",
    //     header:"why did i make this",
    //     note:"I think instead of a newbie discount we have an oldbie discount where I get<br>80 cubes for free and have all my bill paid for me and I get a house and a car and<br>a sexy trophy wife who cooks me big fucking steak and baked potatoes every night",
    //     footer:"i spent too much time on this",
    //     notice:"0 per LemonSoda",
    //     background:"holidays/background4", cookie:"holidays/cookie4", currency:"token", price:"0.1",
    //     colors:{
    //         header: "#93caf6",
    //         details:{
    //             header: "#6379c4c2", item:"#5881d0", image:"#2e426a"
    //         }
    //     },
    //     details:[
    //         {name:"HyperCubes", image:"cube", count:80},
    //         {name:"Bills", image:"bill", count:"Paid"},
    //         {name:"House", image:"home", count:1},
    //         {name:"Car", image:"bravecar", count:1},
    //         {name:"Sexy Trophy Wife", image:"trophy", count:1}
    //     ]
    // }
];

let index = 0;

$("body").on("click", function() {
    index++;
    if (index === packages.length) index = 0;
    updatePackage(packages[index]);
});

updatePackage(packages[index]);

function updatePackage(package) {
    $(".background").css("background-image", `url(images/${package.background}.png)`);
    $("h1").text(package.name);
    $("h3").text(package.header).css("color", package.colors.header);
    $(".text_title_note").html(package.note);
    $(".text_note").html(package.footer).css("width", package.width);
    $(".package_cookie").attr("src", `images/${package.cookie}.png`);
    $(".button.package > .flex > .text_price").text(package.price.toLocaleString());
    $(".header").css("background-color", package.colors.details.header);
    $(".package_details").css("height", "");

    if (!package.notice) $(".button.package > .text_notice").text("1 per member");
    else $(".button.package > .text_notice").text(package.notice);

    if (!package.currency) $(".button.package > .flex > img").hide();
    else $(".button.package > .flex > img").show().attr("src", `images/${package.currency}.png`);

    if (package.method4) $(".method4").show();
    else $(".method4").hide();

    if (package.details.length >= 5)
    $(".package_details").css("height", "auto");

    $(".package_details > .content").empty();
    package.details.forEach(item => {
        if (item.separator) {
          $(".package_details > .content").append(
            `<div class="flex separator">
                <div></div>${item.label}<div></div>
            </div>`
          );
          return;
        }
        $(".package_details > .content").append(
            `<div class="flex item" style="background-color:${package.colors.details.item}">
                <div class="flex image" style="background-color:${package.colors.details.image}">
                    <img src="images/${item.image}.png">
                </div>
                <div class="flex flexcol">
                    <p class="text_border text_small">${item.name}</p>
                    <p class="text_border">${item.count.toLocaleString()}</p>
                </div>
            </div>`
        );
    });
}