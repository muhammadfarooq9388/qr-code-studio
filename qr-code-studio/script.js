function generateQR(){

    let input =
    document.getElementById("qrInput").value;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(
        document.getElementById("qrcode"),
        {
            text: input,
            width: 250,
            height: 250
        }
    );
}