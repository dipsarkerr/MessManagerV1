
  let currentTab = 'meal';

  const mealOptions = `
    <option value="vegetables">Fresh Vegetables &amp; Greens</option>
    <option value="meat_fish" selected>Fish, Meat &amp; Poultry</option>
    <option value="rice_spices">Rice, Lentils (Daal) &amp; Spices</option>
    <option value="cooking_oil">Cooking Oil, Salt &amp; Condiments</option>
    <option value="daily_grocery">Daily Breakfast / Dairy &amp; Bread</option>
    <option value="emergency_snack">Evening Mess Snacks</option>
  `;

  const otherOptions = `
    <option value="wifi_bill" selected>Wifi / Internet Bill (Shared)</option>
    <option value="cook_salary">Cook / Khala Monthly Salary (Shared)</option>
    <option value="gas_cylinder">LP Gas Cylinder Refill (Shared)</option>
    <option value="room_rent">Mess Flat Rent / Water Bill (Shared)</option>
    <option value="newspaper">Daily Newspaper / Trash Bill (Shared)</option>
    <option value="individual_penalty">Individual Member Fine / Extra Item</option>
  `;

  function switchCostTab(tab) {
    currentTab = tab;
    const tabMeal = document.getElementById('tabMealCost');
    const tabOther = document.getElementById('tabOtherCost');
    const heading = document.getElementById('formHeading');
    const badge = document.getElementById('formBadge');
    const icon = document.getElementById('formHeaderIcon');
    const categorySelect = document.getElementById('costCategory');
    const targetWrap = document.getElementById('individualMemberTargetWrap');
    const submitBtnText = document.getElementById('submitButtonText');
    const breakdown = document.getElementById('itemBreakdown');

    if (tab === 'meal') {
      // Style tabs
      tabMeal.className = "flex items-center gap-space-xs px-space-md py-space-xs rounded-[0.75rem] bg-primary text-on-primary font-label-md text-label-md transition-all shadow-xs";
      tabOther.className = "flex items-center gap-space-xs px-space-md py-space-xs rounded-[0.75rem] text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all";

      // Form updates
      heading.innerText = "New Bazaar Entry";
      badge.innerText = "Meal Ledger";
      badge.className = "px-space-xs py-0.5 rounded-[0.125rem] text-[11px] font-label-sm font-semibold tracking-wide uppercase bg-surface-mint-subtle text-primary";
      icon.innerText = "add_shopping_cart";
      categorySelect.innerHTML = mealOptions;
      targetWrap.classList.add('hidden');
      targetWrap.classList.remove('flex');
      submitBtnText.innerText = "Record Meal Cost";
      breakdown.placeholder = "e.g. Broiler chicken 4.5kg @ ৳210 = ৳945, Rui fish 2kg @ ৳340 = ৳680, Onions 2kg = ৳130";
      
      // Auto-filter table to meal
      document.getElementById('tableCategoryFilter').value = 'all';
      filterTable();
    } else {
      // Style tabs
      tabOther.className = "flex items-center gap-space-xs px-space-md py-space-xs rounded-[0.75rem] bg-primary text-on-primary font-label-md text-label-md transition-all shadow-xs";
      tabMeal.className = "flex items-center gap-space-xs px-space-md py-space-xs rounded-[0.75rem] text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all";

      // Form updates
      heading.innerText = "New Utility or Other Cost";
      badge.innerText = "Utility / Other Ledger";
      badge.className = "px-space-xs py-0.5 rounded-[0.125rem] text-[11px] font-label-sm font-semibold tracking-wide uppercase bg-surface-container text-on-surface-variant";
      icon.innerText = "receipt";
      categorySelect.innerHTML = otherOptions;
      targetWrap.classList.remove('hidden');
      targetWrap.classList.add('flex');
      submitBtnText.innerText = "Record Utility Cost";
      breakdown.placeholder = "e.g. November Dot Internet Invoice #49021 paid via bKash";

      // Auto-filter table to other
      document.getElementById('tableCategoryFilter').value = 'all';
      filterTable();
    }
  }

  function filterTable() {
    const filter = document.getElementById('tableCategoryFilter').value;
    const rows = document.querySelectorAll('.cost-row');
    rows.forEach(row => {
      const type = row.getAttribute('data-type');
      if (filter === 'all' || filter === type) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  function updateFileLabel(input) {
    const label = document.getElementById('fileNameLabel');
    if (input.files && input.files[0]) {
      label.innerText = input.files[0].name;
    } else {
      label.innerText = "Upload slip photo / snapshot";
    }
  }

  function handleCostSubmit() {
    const amount = document.getElementById('expenseAmount').value;
    const date = document.getElementById('expenseDate').value;
    const purchaser = document.getElementById('expensePurchaser').options[document.getElementById('expensePurchaser').selectedIndex].text;
    const category = document.getElementById('costCategory').options[document.getElementById('costCategory').selectedIndex].text;
    const desc = document.getElementById('itemBreakdown').value || category;
    const paidRadio = document.querySelector('input[name="paidFrom"]:checked').value;
    const paidText = paidRadio === 'mess_cash' ? 'Mess Cash' : 'Out-of-pocket';

    if (!amount || amount <= 0) return;

    // Prepend new row
    const tbody = document.getElementById('expenseLedgerBody');
    const newTr = document.createElement('tr');
    newTr.className = 'cost-row hover:bg-surface-canvas/80 transition-colors animate-pulse';
    newTr.setAttribute('data-type', currentTab);

    const isMeal = currentTab === 'meal';
    const badgeStyle = isMeal 
      ? 'bg-surface-mint-subtle text-primary' 
      : 'bg-surface-container text-on-surface-variant';

    newTr.innerHTML = `
      <td class="py-space-md px-space-md">
        <div class="flex flex-col">
          <span class="font-tabular-data text-tabular-data font-semibold text-text-primary">${date} (Just now)</span>
          <span class="font-body-sm text-body-sm text-text-secondary line-clamp-1">${desc}</span>
        </div>
      </td>
      <td class="py-space-md px-space-sm">
        <span class="font-label-md text-label-md text-text-primary">${purchaser.split(' ')[0]}</span>
        <span class="block font-label-sm text-label-sm ${paidRadio === 'mess_cash' ? 'text-text-secondary' : 'text-status-warning'}">${paidText}</span>
      </td>
      <td class="py-space-md px-space-sm">
        <span class="inline-flex px-2 py-0.5 rounded-[0.75rem] text-[11px] font-label-sm font-semibold ${badgeStyle}">${category.split(' ')[0]}</span>
      </td>
      <td class="py-space-md px-space-md text-right font-tabular-data text-tabular-data font-bold text-text-primary">
        ৳${Number(amount).toLocaleString()}
      </td>
      <td class="py-space-md px-space-sm text-center">
        <span class="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-medium">
          <span class="material-symbols-outlined text-[16px]">verified</span>
        </span>
      </td>
      <td class="py-space-md px-space-md text-right">
        <button type="button" class="p-1 hover:bg-surface-subtle text-text-secondary rounded-[0.125rem] transition-colors" title="View Voucher Receipt">
          <span class="material-symbols-outlined text-[18px]">receipt</span>
        </button>
      </td>
    `;

    tbody.insertBefore(newTr, tbody.firstChild);

    // Reset inputs
    document.getElementById('expenseAmount').value = '';
    document.getElementById('itemBreakdown').value = '';
    document.getElementById('fileNameLabel').innerText = "Upload slip photo / snapshot";
    
    setTimeout(() => {
      newTr.classList.remove('animate-pulse');
    }, 1200);
  }
