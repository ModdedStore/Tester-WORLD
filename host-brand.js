(function () {
    document.title = document.title
        .replace(/GamerHack|by GamerHack/gi, "Tester World")
        .replace(/PS4\s*FW\s*Host/gi, "Tester World PS4 Host");

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];

    while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
    }

    textNodes.forEach(function (node) {
        if (node.nodeValue && /GamerHack/i.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(/by\s*GamerHack/gi, "by Tester World");
            node.nodeValue = node.nodeValue.replace(/GamerHack/gi, "Tester World");
        }
    });

    if (!document.querySelector(".gh-shell") && !document.querySelector(".tw-host-nav")) {
        const nav = document.createElement("nav");
        nav.className = "tw-host-nav";
        nav.setAttribute("aria-label", "Tester World");
        const pathParts = window.location.pathname.split("/").filter(Boolean);
        const folderDepth = Math.max(0, pathParts.length - 1);
        const rootHref = folderDepth === 0 ? "index.html" : "../".repeat(folderDepth) + "index.html";
        nav.innerHTML =
            '<a class="tw-host-brand" href="' + rootHref + '"><b>TESTER</b> WORLD</a>' +
            '<a class="tw-host-back" href="' + rootHref + '">العودة للرئيسية</a>';
        document.body.insertBefore(nav, document.body.firstChild);
    }
})();
