(function () {
    document.title = document.title
        .replace(/\bGamerHack\b|\bTester World\b/gi, "Tester Explore")
        .replace(/PS4\s*FW\s*Host/gi, "Tester Explore PS4 Host");

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];

    while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
    }

    textNodes.forEach(function (node) {
        if (node.nodeValue && (/\bGamerHack\b/i.test(node.nodeValue) || /\bTester World\b/i.test(node.nodeValue))) {
            node.nodeValue = node.nodeValue.replace(/\bGamerHack\b|\bTester World\b/gi, "Tester Explore");
        }
    });

    if (!document.querySelector(".gh-shell") && !document.querySelector(".tw-host-nav")) {
        const nav = document.createElement("nav");
        nav.className = "tw-host-nav";
        nav.setAttribute("aria-label", "Tester Explore");
        const pathParts = window.location.pathname.split("/").filter(Boolean);
        const folderDepth = Math.max(0, pathParts.length - 1);
        const rootHref = folderDepth === 0 ? "index.html" : "../".repeat(folderDepth) + "index.html";
        nav.innerHTML =
            '<a class="tw-host-brand" href="' + rootHref + '"><span class="tw-host-mark" aria-hidden="true">TE</span><span><b>TESTER</b> EXPLORE</span></a>' +
            '<a class="tw-host-back" href="' + rootHref + '">العودة للرئيسية</a>';
        document.body.insertBefore(nav, document.body.firstChild);
    }
})();
