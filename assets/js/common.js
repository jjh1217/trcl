//Eenter key 방지 함수
function enterBrakey(e) { 
    if(e.keyCode==13 && e.srcElement.type != "textarea") 
    return false; 
} 

//스크롤 내릴 시 header, 이동 버튼 효과
$(window).scroll(function(){
    var scroll_bar = $(this).scrollTop();
    if(scroll_bar > 0) {
        $("header").addClass("down");
        $(".move-box").fadeIn(300);
    } else {
        $("header").removeClass("down");
        $(".move-box").fadeOut(300);
    }
});

//스크롤 상,하 이동
$(".move-box").on("click", "button", function(){
    if($(this).hasClass("up")) {
        $("html, body").animate({scrollTop: 0}, 500);
    } else if($(this).hasClass("down")) {
        $("html, body").animate({scrollTop: $(document).height()}, 500);
    }
});

//메뉴 닫기 (터치 후 아래로 스와이프)
$(".menu-wrap").swipe({
    swipeDown: function(event, direction, distance, duration, fingerCount, fingerData) {
        $(".menu-wrap").fadeOut(300);
        $(".menu-box").slideUp(300);
        $(".header-menu").removeClass("on");
    },
    threshold: 20
});

//header 메뉴 버튼 클릭 시 메뉴 toggle
$(".header-menu").on("click", function () {
    $(this).toggleClass("on");
    if($(this).hasClass("on")){
        $(".menu-wrap").fadeIn(300);
        $(".menu-box").slideDown(300);
    } else {
        $(".menu-wrap").fadeOut(300);
        $(".menu-box").slideUp(300);
    }
});

//뒤로가기 시 메뉴 숨기기
$(".header-prev").on("click", function(){
    $(".menu-wrap").fadeOut(300);
    $(".menu-box").slideUp(300);
}); 

//로딩 - rotate 효과
var rotation = function (){
    $(".loading_box span").rotate({
        angle: -84,
        animateTo: 68,
        duration: 3500,
        easing: function (x,t,b,c,d){ 
            return c*(t/d)+b;
        },
        callback: rotation2
    });
}
var rotation2 = function (){
    $(".loading_box span").rotate({
        angle: 68,
        animateTo: -84,
        duration: 3500,
        easing: function (x,t,b,c,d){ 
            return c*(t/d)+b;
        },
        callback: rotation
    });
}

//로딩 보여주기
$(".loading_show").on("click", function(){
    rotation();
    $(".loading").fadeIn(200);
    setTimeout(() => {
       location.reload();
    }, 4000);
});

//뒤로가기 시 로딩 숨기기
$(window).bind("pageshow", function (event) {
    if (event.originalEvent.persisted) {
        $(".loading").hide();
    }
});

//검색
$(".search-box input").on("keydown", function(e){
    if (e.keyCode === 13) {
        if (window.event) {
            if($(this).val().trim() == "") {
                e.preventDefault();
                console.log("검색 입력값 X");
            } else {
                $(this).closest("form").submit();
            }
        }
    }
});

//아코디언
$(".acco-box > li > h3").on("click", function(){
    $(this).toggleClass("active");
    if($(this).hasClass("active")) {
        $(this).siblings("div").slideDown(200);
    } else {
        $(this).siblings("div").slideUp(200);
    }
});

//줄임말
$(".bubble-item").each(function(){
    var t_og = $(this).text();
    if($(this).hasClass("w-ad")) {
        //줄임말 표시
        var w_comb = t_og.substr(0, 4) + " .... " + t_og.substr(-4, 4);
        $(this).text(w_comb);
    }

    //말풍선 보여주기
    $(this).on("click", function(){
        $(".bubble").hide();
        $(this).siblings(".bubble").find("span").text(t_og);
        $(this).siblings(".bubble").show();
    });

    //복사
    $("#copyButton").on("click", function () {
        var createInput = document.createElement("input");
        createInput.setAttribute("type", "text");
        document.getElementById("textToCopy").appendChild(createInput);
        createInput.value = t_og;
        createInput.select();
        document.execCommand("copy");
        document.getElementById("textToCopy").removeChild(createInput);
        confirmOpen();
    });
});

//복사기능 여러개 있는 곳
$(".copyItem").on("click", ".copyBtn", function(){
    $(this).closest(".copyItem").siblings(".copyTxt").removeClass("hide");
    $(this).closest(".copyItem").siblings(".copyTxt").select();
    document.execCommand("copy");
    $(this).closest(".copyItem").siblings(".copyTxt").addClass("hide");
    confirmOpen();
});

//말풍선 숨기기
$("html").click(function(e) { 
    if(!$(e.target).hasClass("bubble-item")){
        $(".bubble").hide();
    } 
});

//form 에러 닫기
$(".error-wrap span").on("click", function(){
    $(".error-wrap").slideUp(200);
});

//비밀번호 보기
$(".form-view > span").on("click", function(){
    $(this).toggleClass("on");
    if($(this).hasClass("on")){
        $(this).siblings("input").attr("type", "text");
    } else{
        $(this).siblings("input").attr("type", "password");
    }
});

//동의 체크박스
$(".form-chk input[type='checkbox']").on("click", function(){
    if ($(this).prop("checked")) {
        //체크 시 효과
        $(this).parents("label").addClass("active");
    } else {
        $(this).parents("label").removeClass("active");
    }
});

//4자리 제한 함수 (type="number")
function maxLengthCheck(object){
    if (object.value.length > object.maxLength){
        object.value = object.value.slice(0, object.maxLength);
    }    
}

//숫자만 입력 가능 (소수점 가능)
$(".form-num input").on("input", function(){
    this.value = this.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1");
});

//확인 모달 - 열기
$(".confirm-open").on("click", function(){
    var is_val = true;
    confirmOpen();
    $(".confirm-box").hide();
    
    $(".form-box input, .form-box textarea, .form-box select").each(function(){
        if($(this).closest(".required").hasClass("user_name")) {
            //이름
            if($(this).val() == ""){
                $(".gate p").html("이름을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_email")) {
            //이메일
            var filter = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
            if($(this).val() == ""){
                $(".gate p").html("이메일을 입력해 주세요.");
                return is_val = false;
            } else if (!filter.test($(this).val().trim())) {
                $(".gate p").html("올바른 형식의 이메일이 아닙니다.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_id")) {
            //아이디
            if($(this).val() == ""){
                $(".gate p").html("아이디를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_psw")) {
            //비밀번호
            if($(this).val() == ""){
                $(".gate p").html("비밀번호를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_pswChk")) {
            //비밀번호 확인
            if($(this).val() == ""){
                $(".gate p").html("위에 입력하신 비밀번호와 동일한<br>비밀번호를 다시 한번 더 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_pswNew")) {
            //새로운 비밀번호
            if($(this).val() == ""){
                $(".gate p").html("새로운 비밀번호를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("user_pswWallet")) {
            //지갑 비밀번호
            if($(this).val() == ""){
                $(".gate p").html("지갑 비밀번호를 입력해 주세요.");
                return is_val = false;
            } else {
                if($(this).val().length < 8) {
                    $(".gate p").html("지갑 비밀번호는 8자리 이상 입력해 주셔야 합니다.");
                    return is_val = false;
                }
            }
        } else if($(this).closest(".required").hasClass("user_phone")) {
            //연락처
            if($(this).val() == ""){
                $(".gate p").html("연락처를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).hasClass("addr")) {
            //주소
            if($(this).val() == ""){
                $(".gate p").html("주소 찾기를 통해 주소를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).hasClass("addr_detail")) {
            //상세 주소
            if($(this).val() == ""){
                $(".gate p").html("상세 주소를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("write_tit")) {
            //글 제목
            if($(this).val() == ""){
                $(".gate p").html("제목을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("write_txt")) {
            //글 내용
            if($(this).val() == ""){
                $(".gate p").html("내용을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("klay_wallet")) {
            //KLAY 지갑주소
            if($(this).val() == ""){
                $(".gate p").html("받으시려는 KLAY 지갑주소를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("klay_send")) {
            //KLAY 송금액
            if($(this).val() == ""){
                $(".gate p").html("보내시려는 KLAY 수량을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("trcl_wallet")) {
            //TRCL 지갑주소
            if($(this).val() == ""){
                $(".gate p").html("받으시려는 TRCL 지갑주소를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("trcl_send")) {
            //TRCL 송금액
            if($(this).val() == ""){
                $(".gate p").html("보내시려는 TRCL 수량을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("chk_servies")) {
            //서비스 이용 약관
            if(!$(this).prop("checked")){
                $(".gate p").html("서비스 이용 약관에 체크해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("chk_privacy")) {
            //개인정보처리
            if(!$(this).prop("checked")){
                $(".gate p").html("개인정보처리방침에 체크해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("chk_pay")) {
            //결제 및 개인 정보
            if(!$(this).prop("checked")){
                $(".gate p").html("결제 및 개인정보 제공에 체크해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".required").hasClass("nft_img")) {
            //NFT 이미지
            if($(this).val() == ""){
                $(".gate p").html("NFT 이미지를 등록해 주세요.");
                return is_val = false;
            }
        }
    });

    console.log("form 완료 : " + is_val);

    if(is_val) {
        showLast();
    } else{
        showGate();
    }
});

//확인 모달 - 닫기 (확인 - submit)
$(".confirm-done").on("click", function(){
    confirmClose();
    if($(this).prop("tagName") == "BUTTON") {
        console.log("form submit 성공");
        //$(this).attr("type", "submit");
        rotation();
        $(".loading").fadeIn(200);
        setTimeout(() => {
            $(location).attr("href", "../main.html");
        }, 5000);
    }
});

//확인 모달 - 닫기 (휘소)
$(".confirm-cancel").on("click", function(){
    confirmClose();
});

//확인 모달 - 열기 함수
function confirmOpen(){
    $(".confirm-modal").fadeIn(200);
    $(".confirm-box").slideDown(200);
}

//확인 모달 - 닫기 함수
function confirmClose(){
    $(".confirm-modal").fadeOut(200);
    $(".confirm-box").slideUp(200);
}

//확인 모달 - last 보여주기
function showLast(){
    $(".confirm-box.gate").hide();
    $(".confirm-box.last").show();
}

//확인 모달 - gate 보여주기
function showGate(){
    $(".confirm-box.last").hide();
    $(".confirm-box.gate").show();
}

//숫자 콤마(,) 표시 함수
function comaPlus(price) {
    var parts = price.toString().split("."); 
    return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (parts[1] ? "." + parts[1] : "");
}

//숫자 콤마(,) 제거 함수
function comaMinus(price) {
    price = "" + price.replace(/,/gi, "");
    return (parseFloat(price.replace(/(^\s*)|(\s*$)/g, "")));
}

//준비 중 - 경고 모달 함수
function preparing(e) {
    e.preventDefault();
    confirmOpen();
    showGate();
    $(".gate p").html("NFT 발행 준비 중입니다.");
}