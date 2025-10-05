function btnClick(event) {
    event.preventDefault();
    this.classList.toggle("open");
    const menuMask = document.querySelector(".menu--mask");
    if (menuMask) {
        menuMask.classList.toggle("is-active");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // --- どのページでも実行する共通の処理 ---
    const menu__btn = document.querySelector("#menu__btn");
    if (menu__btn) {
        menu__btn.addEventListener("click", btnClick);
    }

    // --- スライダーがあるページだけで実行する処理 ---
    if (document.querySelector(".slick__box")) {
        $(".slick__box").slick({
            arrows: false,
            dots: true,
            centerMode: false,
            slidesToShow: 3,
            autoplay: true,
            autoplaySpeed: 1500,
            responsive: [
                {
                    breakpoint: 900,
                    settings: {
                        slidesToShow: 1,
                    },
                },
            ],
        });
    }

    if (document.querySelector(".Slick__box")) {
        $(".Slick__box").slick({
            arrows: false,
            dots: false,
            centerMode: false,
            slidesToShow: 1,
            autoplay: true,
            autoplaySpeed: 1500,
            responsive: [
                {
                    breakpoint: 900,
                    settings: {
                        slidesToShow: 1,
                    },
                },
            ],
        });
    }

    // --- 予約ページだけで実行する処理 ---
    const bookingDaysInput = document.getElementById("days");
    if (bookingDaysInput) {
        // --- 予約ページ用の要素をすべてこの中で取得 ---
        const openModalBtn = document.getElementById("booking__list");
        const myModal = document.getElementById("myModal");
        const choiceButtons = document.querySelectorAll(".choice-btn");
        const bookingPeopleSelect = document.getElementById("bookingPeople");
        const totalPriceDisplay = document.getElementById("totalPriceDisplay");
        let fpInstance;

        // === Flatpickrの初期化 (最終修正版) ===
        fpInstance = flatpickr(bookingDaysInput, {
            locale: "ja",
            minDate: "today",
            dateFormat: "Y年m月d日",
            clickOpens: false,
            mode: "range",
            onChange: function (selectedDates, dateStr, instance) {
                if (selectedDates.length === 2) {
                    const diffDays =
                        (selectedDates[1] - selectedDates[0]) /
                        (1000 * 60 * 60 * 24);
                    if (diffDays > 2) {
                        alert("ご宿泊は最大3日間（2泊）までとなります。");
                        instance.clear();
                    }
                }
                calculateTotalPrice();
            },
        });

        bookingDaysInput.addEventListener("click", () => {
            if (fpInstance) fpInstance.open();
        });

        // === モーダル開閉関数 ===
        function openModal() {
            if (myModal) {
                document.body.classList.add("no-scroll");
                myModal.classList.add("show");
            }
        }
        function closeModal() {
            if (myModal) {
                document.body.classList.remove("no-scroll");
                myModal.classList.remove("show");
            }
        }

        // === モーダル関連イベントリスナー ===
        if (openModalBtn) {
            openModalBtn.addEventListener("click", openModal);
        }
        choiceButtons.forEach((button) => {
            button.addEventListener("click", (event) => {
                const clickedButton = event.currentTarget;
                if (openModalBtn) {
                    openModalBtn.value = clickedButton.dataset.choice;
                    openModalBtn.dataset.selectedValue =
                        clickedButton.dataset.value;
                    openModalBtn.dataset.selectedPrice =
                        clickedButton.dataset.price;
                }
                closeModal();
                calculateTotalPrice();
            });
        });
        if (myModal) {
            myModal.addEventListener("click", (event) => {
                if (event.target === myModal) closeModal();
            });
        }

        // === 合計金額計算関数 ===
        function calculateTotalPrice() {
            let selectedPlanPrice = 0;
            if (openModalBtn && openModalBtn.dataset.selectedPrice) {
                selectedPlanPrice = parseInt(
                    openModalBtn.dataset.selectedPrice
                );
            }
            const numberOfPeople = parseInt(bookingPeopleSelect.value || "1");
            let numberOfNights = 0;
            if (fpInstance && fpInstance.selectedDates.length === 2) {
                const diffTime = Math.abs(
                    fpInstance.selectedDates[1] - fpInstance.selectedDates[0]
                );
                numberOfNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            }
            const totalPrice =
                selectedPlanPrice * numberOfPeople * numberOfNights;
            if (totalPriceDisplay) {
                totalPriceDisplay.querySelector(
                    "span"
                ).textContent = `¥${totalPrice.toLocaleString()}`;
            }
        }

        // === 初期ロード時の処理 ===
        if (
            openModalBtn &&
            !openModalBtn.dataset.selectedValue &&
            choiceButtons.length > 0
        ) {
            const firstChoiceBtn = choiceButtons[0];
            openModalBtn.value = firstChoiceBtn.dataset.choice;
            openModalBtn.dataset.selectedValue = firstChoiceBtn.dataset.value;
            openModalBtn.dataset.selectedPrice = firstChoiceBtn.dataset.price;
        }
        calculateTotalPrice();
        if (bookingPeopleSelect) {
            bookingPeopleSelect.addEventListener("change", calculateTotalPrice);
        }
    }
    window.onload = function () {
        const loadingElement = document.getElementById("loading");
        if (loadingElement) {
            setTimeout(function () {
                loadingElement.classList.add("loaded");
            }, 1000);
        }
    };
    const submitAlertBtn = document.getElementById("submit-alert");

    if (submitAlertBtn) {
        submitAlertBtn.addEventListener("click", function () {
            window.alert(
                "予約完了しました。※当サイトはデモサイトなので予約はしておりません。"
            );
        });
    }
});
