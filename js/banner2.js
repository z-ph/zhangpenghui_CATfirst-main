
// console.log(find)
const banner2 = {
    imgs: document.querySelectorAll('.imgs img'),
    cards: document.querySelectorAll('.imgs .img-container2'),
    imgsContainer: find('.imgs'),
    root: document.documentElement,
    left: find('section .section-banner .left'),
    right: find('section .section-banner .right'),
    timer: null,
    maxIndex: 0,
    //获取imgsContainer的真实宽度
    realWidth() { return this.imgsContainer.scrollWidth },
    viewWidth() { return this.imgsContainer.clientWidth },
    gapWidth() {
        return parseFloat(window.getComputedStyle(this.imgsContainer).gap) || 0
    },
    cardWidth() {
        return this.cards[0]?.getBoundingClientRect().width || 0
    },
    maxTranslate() {
        return Math.max(0, this.realWidth() - this.viewWidth())
    },
    offsetOnce() {
        return this.cardWidth() + this.gapWidth()
    },
    getMaxIndex() {
        if (!this.canSlide()) {
            return 0
        }
        return Math.ceil(this.maxTranslate() / this.offsetOnce())
    },
    index: 0,
    rightDirection: true,
    canSlide() {
        return this.maxTranslate() > 0 && this.offsetOnce() > 0
    },
    move(offset) {
        this.imgsContainer.style.transform = `translateX(-${offset}px)`
    },
    syncPosition() {
        this.maxIndex = this.getMaxIndex()
        if (!this.canSlide()) {
            this.index = 0
        } else {
            this.index = Math.min(this.index, this.maxIndex)
        }
        this.move(Math.min(this.index * this.offsetOnce(), this.maxTranslate()))
        this.updateControls()
    },
    updateControls() {
        const hidden = !this.canSlide()
        this.left.style.visibility = hidden || this.index === 0 ? 'hidden' : 'visible'
        this.right.style.visibility = hidden || this.index === this.maxIndex ? 'hidden' : 'visible'
    },
    leftOffset() {
        clearInterval(this.timer)
        if (!this.canSlide() || this.index === 0) {
            this.index = 0
            this.rightDirection = true
            this.syncPosition()
            return
        } else {
            this.index--
            if (this.index === 0) {
                //自动轮播转向
                this.rightDirection = true
            }
            this.syncPosition()
        }
        this.autoPlay()
    },
    rightOffset() {
        clearInterval(this.timer)
        if (!this.canSlide() || this.index === this.maxIndex) {
            this.syncPosition()
            return
        } else {
            this.index++
            if (this.index === this.maxIndex) {
                //自动轮播转向
                this.rightDirection = false
            }
            this.syncPosition()
        }
        this.autoPlay()
    },
    init() {
        // 给每个img加上图片路径
        this.imgs.forEach((item, index) => {
            item.src = `./image/2${index + 1}.jpg`
        })
        // 给左右箭头添加点击事件
        this.left.addEventListener('click', () => {
            this.leftOffset()
        })
        this.right.addEventListener('click', () => {
            this.rightOffset()
        })
        window.addEventListener('resize', () => {
            this.syncPosition()
        })
        this.syncPosition()
        //启动自动轮播
        this.autoPlay()
        //当鼠标悬停在图片区域时，停止自动轮播
        this.imgsContainer.addEventListener('mouseover', () => {
            clearInterval(this.timer)
        })
        //当鼠标离开图片区域时，重新启动自动轮播
        this.imgsContainer.addEventListener('mouseout', () => {
            this.autoPlay()
        })
    },
    autoPlay() {
        clearInterval(this.timer)
        if (!this.canSlide()) {
            return
        }
        //判断当前方向，实现自动来回轮播
        if (this.rightDirection) {
            this.timer = setInterval(() => {
                this.rightOffset()
            }, 2000)
        } else {
            this.timer = setInterval(() => {
                this.leftOffset()
            }, 2000)
        }
    }
}


banner2.init()
