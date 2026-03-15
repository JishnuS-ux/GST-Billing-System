let billCount = 1;

// Generate Invoice Number
function generateBillNo() {
    let year = new Date().getFullYear();
    let billNo = String(billCount).padStart(2, '0') + "/" + year;
    document.getElementById("billNo").value = billNo;
}

// Set Today's Date
function setDate() {
    let today = new Date().toISOString().split("T")[0];
    document.getElementById("date").value = today;
}

generateBillNo();
setDate();

// Add Product Row
function addRow() {

    let table = document.getElementById("productTable");
    let rowCount = table.rows.length;

    let row = table.insertRow();

    row.innerHTML = `

<td>${rowCount}</td>
<td><input type="text"></td>
<td><input type="text"></td>
<td><input type="text"></td>
<td><input type="number" class="qty" oninput="calculate()"></td>
<td><input type="text"></td>
<td><input type="number" class="rate" oninput="calculate()"></td>
<td class="amount">0</td>
`;

}

// Calculation Function
function calculate() {

    let qty = document.querySelectorAll(".qty");
    let rate = document.querySelectorAll(".rate");
    let amount = document.querySelectorAll(".amount");

    let subtotal = 0;

    for (let i = 0; i < qty.length; i++) {

        let q = parseFloat(qty[i].value) || 0;
        let r = parseFloat(rate[i].value) || 0;

        let total = q * r;

        amount[i].innerText = total.toFixed(2);

        subtotal += total;

    }

    let igst = parseFloat(document.getElementById("igstInput").value) || 0;

    let cgst = subtotal * 0.09;
    let sgst = subtotal * 0.09;

    let grandTotal = subtotal + cgst + sgst + igst;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("cgst").innerText = cgst.toFixed(2);
    document.getElementById("sgst").innerText = sgst.toFixed(2);
    document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);

    // HSN Summary
    document.getElementById("taxable").innerText = subtotal.toFixed(2);
    document.getElementById("central").innerText = cgst.toFixed(2);
    document.getElementById("state").innerText = sgst.toFixed(2);
    document.getElementById("taxTotal").innerText = (cgst + sgst).toFixed(2);

    // Convert to words
    document.getElementById("amountWords").innerText = numberToWords(Math.round(grandTotal)) + " Only";

}

// Convert Number to Words
function numberToWords(num) {

    let a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen",
        "Eighteen", "Nineteen"];

    let b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    if ((num = num.toString()).length > 9) return "Overflow";

    let n = ("000000000" + num).substr(-9).match(/.{1,2}/g);

    let str = "";

    str += (n[0] != 0) ? (a[Number(n[0])] || b[n[0][0]] + " " + a[n[0][1]]) + " Crore " : "";
    str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + " " + a[n[1][1]]) + " Lakh " : "";
    str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + " " + a[n[2][1]]) + " Thousand " : "";
    str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + " " + a[n[3][1]]) + " Hundred " : "";
    str += (n[4] != 0) ? ((str != "") ? "and " : "") + (a[Number(n[4])] || b[n[4][0]] + " " + a[n[4][1]]) : "";

    return str.trim();

}

// New Bill
function newBill() {

    billCount++;

    generateBillNo();

    document.getElementById("productTable").innerHTML = `

<tr>
<th>Sl No</th>
<th>Description</th>
<th>Size</th>
<th>HSN Code</th>
<th>Qty</th>
<th>Unit</th>
<th>Rate</th>
<th>Amount</th>
</tr>
`;

    document.getElementById("subtotal").innerText = 0;
    document.getElementById("igst").innerText = 0;
    document.getElementById("cgst").innerText = 0;
    document.getElementById("sgst").innerText = 0;
    document.getElementById("grandTotal").innerText = 0;
    document.getElementById("amountWords").innerText = "Zero Only";

}
function saveInvoice() {

    let invoices = JSON.parse(localStorage.getItem("invoices")) || [];

    let invoice = {

        billNo: document.getElementById("billNo").value,
        date: document.getElementById("date").value,
        customer: document.querySelector("table input").value,
        total: document.getElementById("grandTotal").innerText

    };

    invoices.push(invoice);

    localStorage.setItem("invoices", JSON.stringify(invoices));

}
