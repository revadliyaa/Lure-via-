document.addEventListener("DOMContentLoaded", () => {
  const productItems = document.querySelectorAll(".product-item")
  const priceCheckboxes = document.querySelectorAll(".price-options input")
  const categoryCheckboxes = document.querySelectorAll(".category-options input")
  const searchInput = document.getElementById("searchInput")

  let filteredProducts = Array.from(productItems)

  function updateProductDisplay() {
    productItems.forEach((item) => {
      item.style.display = "none"
    })

    filteredProducts.forEach((item) => {
      item.style.display = "block"
    })
  }

  function applyFilters() {
    const selectedPrices = []
    priceCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedPrices.push(checkbox.value)
      }
    })

    const selectedCategories = []
    categoryCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedCategories.push(checkbox.value)
      }
    })

    filteredProducts = Array.from(productItems).filter((item) => {
      const itemCategory = item.getAttribute("data-category")
      const itemPrice = Number.parseInt(item.getAttribute("data-price"))

      let matchesPrice = true
      let matchesCategory = true

      if (selectedPrices.length > 0) {
        matchesPrice = selectedPrices.some((priceRange) => {
          const [min, max] = priceRange.split("-").map(Number)
          return itemPrice >= min && itemPrice <= max
        })
      }

      if (selectedCategories.length > 0) {
        matchesCategory = selectedCategories.includes(itemCategory)
      }

      return matchesPrice && matchesCategory
    })

    updateProductDisplay()
  }

  priceCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters)
  })

  categoryCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters)
  })

  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim()

    if (searchTerm === "") {
      applyFilters()
      return
    }

    const selectedPrices = []
    priceCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedPrices.push(checkbox.value)
      }
    })

    const selectedCategories = []
    categoryCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedCategories.push(checkbox.value)
      }
    })

    filteredProducts = Array.from(productItems).filter((item) => {
      const itemCategory = item.getAttribute("data-category")
      const itemPrice = Number.parseInt(item.getAttribute("data-price"))
      const productName = item.querySelector("h3").textContent.toLowerCase()

      let matchesPrice = true
      let matchesCategory = true
      const matchesSearch = productName.includes(searchTerm)

      if (selectedPrices.length > 0) {
        matchesPrice = selectedPrices.some((priceRange) => {
          const [min, max] = priceRange.split("-").map(Number)
          return itemPrice >= min && itemPrice <= max
        })
      }

      if (selectedCategories.length > 0) {
        matchesCategory = selectedCategories.includes(itemCategory)
      }

      return matchesPrice && matchesCategory && matchesSearch
    })

    updateProductDisplay()
  })

  updateProductDisplay()
})
