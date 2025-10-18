export function getPageData() {
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    const body = document.body;
    const html = document.documentElement;

    const documentHeight = Math.max(
        body.scrollHeight, body.offsetHeight, body.clientHeight,
        html.scrollHeight, html.offsetHeight, html.clientHeight
    );

    const documentWidth = Math.max(
        body.scrollWidth, body.offsetWidth, body.clientWidth,
        html.scrollWidth, html.offsetWidth, html.clientWidth
    );

    const currentScrollFromTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const currentScrollFromLeft = window.pageXOffset || document.documentElement.scrollLeft || 0;

    return {
        windowHeight,
        windowWidth,
        documentHeight,
        documentWidth,
        currentScrollFromTop,
        currentScrollFromLeft,
    };
}
