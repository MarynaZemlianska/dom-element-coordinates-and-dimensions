export function createBlurredCoverElement(elementToCover) {
    const rect = elementToCover.getBoundingClientRect();

    const cover = document.createElement('div');
    cover.className = 'cover';
    cover.style.position = 'absolute';
    cover.style.width = rect.width + 'px';
    cover.style.height = rect.height + 'px';
    cover.style.top = (rect.top + window.pageYOffset) + 'px';
    cover.style.left = (rect.left + window.pageXOffset) + 'px';

    return cover;
}
