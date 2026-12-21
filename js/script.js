// font読み込み フェードイン
  // window.onloadより前に動く方が早くなる
  if  (document.fonts) {
      document.fonts.ready.then(function() {
      document.body.classList.add('font-loaded');
      });
    } else {
    // 古いブラウザ対策（フォント読み込みを待たずに表示）
    document.body.classList.add('font-loaded');
    }

//ハンバーガーメニュー
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  menu.classList.toggle('active');
});

// 追従ナビ
$(function() {

  var fixedNav = $('.nav-list');
  var heroHeight = $('#hero').outerHeight();

  function checkScroll() {
    if ($(window).scrollTop() > heroHeight) {
      fixedNav.addClass('is-show');
    } else {
      fixedNav.removeClass('is-show');
    }
  }

  checkScroll();
  $(window).on("scroll", checkScroll);

  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();

    var target = $(this).attr('href');
    var navHeight = fixedNav.outerHeight();
    var position = $(target).offset().top - navHeight;

    $('html, body').animate({
      scrollTop: position
    }, 600);
  });

});

// 画面スクロール時にフェードイン
window.addEventListener('scroll', function() {
  const targets = document.querySelectorAll('.fadein'); // 全てのターゲットを取得

  targets.forEach(function(target) {
    const targetTop = target.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // 画面内に入ったらクラスを付与
    if (targetTop < windowHeight - 0) { // 発火調整
      target.classList.add('is-animated');
    }
  });
});


// Webデザイン：ホバー・クリック・詳細表示
  // サムネイルのボタンをすべて取得
  const button = document.querySelectorAll(".web_design-thumbnail");

  // サムネイルの親要素をすべて取得
  const contents = document.querySelectorAll(".web_design__contents_list");

  // 詳細情報をすべて取得
  const details = document.querySelectorAll(".web_design__contents");


  // 【詳細エリアを表示する関数】
  function showDetail(detail) {

      detail.classList.remove("is-hidden");

      // ブラウザに表示状態を反映させる
      detail.offsetHeight;

      // アニメーション開始
      detail.classList.add("is-open");
  }


  // 【詳細エリアを非表示にする関数】
  function hideDetail(detail) {

      // すでに非表示なら何もしない
      if (detail.classList.contains("is-hidden")) {
          return;
      }

      detail.classList.remove("is-open");

      // アニメーション終了後にdisplay:noneを適用
      function finishAnimation(event) {

          // opacityのアニメーション終了時だけ処理
          if (event.propertyName === "opacity") {

              detail.removeEventListener("transitionend", finishAnimation);

              if (!detail.classList.contains("is-open")) {
                  detail.classList.add("is-hidden");
              }
          }
      }

      detail.addEventListener("transitionend", finishAnimation);
  }


    // 【サムネイルクリック時の処理】
    button.forEach(function(item) {

        item.addEventListener("click", function() {

            // クリックしたボタンのdata-targetを取得
            const target = item.getAttribute("data-target");

            // 対応する詳細情報を取得
            const targetDetail = document.querySelector("#" + target);

            // すべての親要素からis-activeを削除
            contents.forEach(function(content) {
                content.classList.remove("is-active");
            });

            // クリックしたボタンの親要素にis-activeを追加
            item.parentElement.classList.add("is-active");

            // 対象以外の詳細情報を非表示にする
            details.forEach(function(detail) {
                if (detail !== targetDetail) {
                    hideDetail(detail);
                }
            });

            // 対応する詳細情報を表示
            showDetail(targetDetail);

        });
    });


    // 【詳細情報の外側クリックで閉じる処理】
    document.addEventListener("click", function(event) {

        // クリックした場所が詳細情報の中か判定
        const isInsideDetail = Array.from(details).some(function(detail) {
            return detail.contains(event.target);
        });

        // クリックした場所がサムネイルの中か判定
        const isInsideButton = Array.from(button).some(function(item) {
            return item.contains(event.target);
        });

        // サムネイルでも詳細情報でもない場所をクリックした場合
        if (!isInsideButton && !isInsideDetail) {

            // すべての詳細情報を非表示にする
            details.forEach(function(detail) {
                hideDetail(detail);
            });

            // すべての親要素からis-activeを削除
            contents.forEach(function(content) {
                content.classList.remove("is-active");
            });

        }
    });


// ページトップへ
$(function() {

  var pagetop = $('.page-top');
  var heroHeight = $('#hero').outerHeight();

  function checkScroll() {
    if ($(window).scrollTop() > heroHeight) {
      pagetop.addClass('is-show');
    } else {
      pagetop.removeClass('is-show');
    }
  }

  checkScroll();
  $(window).on('scroll', checkScroll);

  pagetop.on('click', function(e) {
    e.preventDefault();

    $('html, body').animate({
      scrollTop: 0
    }, 600);
  });

});
