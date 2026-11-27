/* =========================
   ELEMENTS
========================= */

const notificationBox =
    document.getElementById("notificationBox");

const emptyState =
    document.getElementById("emptyState");

const notificationCount =
    document.getElementById("notificationCount");

const markAllBtn =
    document.getElementById("markAllBtn");

const clearAllBtn =
    document.getElementById("clearAllBtn");


/* =========================
   UPDATE COUNT
========================= */

function updateNotificationCount() {

    const unreadNotifications =
        document.querySelectorAll(
            ".notification.unread"
        );

    const count = unreadNotifications.length;

    notificationCount.textContent = count;

    if (count === 0) {

        notificationCount.style.display = "none";

    } else {

        notificationCount.style.display = "flex";

    }
}


/* =========================
   MARK SINGLE AS READ
========================= */

function markAsRead(notification) {

    notification.classList.remove("unread");

    const dot =
        notification.querySelector(".unread-dot");

    if (dot) {
        dot.remove();
    }

    updateNotificationCount();
}


/* =========================
   CLICK NOTIFICATION
========================= */

document
    .querySelectorAll(".notification")
    .forEach(notification => {

        notification.addEventListener(
            "click",
            function () {

                markAsRead(this);

            }
        );

    });


/* =========================
   MARK ALL AS READ
========================= */

markAllBtn.addEventListener(
    "click",
    function () {

        const notifications =
            document.querySelectorAll(
                ".notification"
            );

        notifications.forEach(notification => {

            notification.classList.remove("unread");

            const dot =
                notification.querySelector(
                    ".unread-dot"
                );

            if (dot) {
                dot.remove();
            }

        });

        updateNotificationCount();

    }
);


/* =========================
   CLEAR ALL
========================= */

clearAllBtn.addEventListener(
    "click",
    function () {

        const confirmation =
            confirm(
                "Are you sure you want to clear all notifications?"
            );

        if (!confirmation) {
            return;
        }

        notificationBox.style.display = "none";

        emptyState.style.display = "block";

        notificationCount.style.display = "none";

    }
);


/* =========================
   INITIAL COUNT
========================= */

updateNotificationCount();