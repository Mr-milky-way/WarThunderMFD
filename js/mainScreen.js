
var ports = [8111, 9222, 10333]
async function FindClient() {
    for (let i = 1; i <= 255; i++) {
        for (let j = 1; j <= 255; j++) {
            for (let k = 0; k < ports.length; k++) {
                let url = `http://192.168.${i}.${j}:${ports[k]}/state`;
                try {
                    await fetch(url, { signal: AbortSignal.timeout(50) }).then((response) => {
                        if (response.ok) {
                            document.getElementById("ipAddress").value = `192.168.${i}.${j}`;
                            document.getElementById("port").value = ports[k];
                            alert(`Client found`);
                        } else {
                            console.log(`No client found at ${url}`);
                        }
                    });
                    return;
                } catch (error) {
                    console.log(`Error connecting to ${url}: ${error}`);
                }
            }
        }
    }
    alert("No client found on the network.");
}

function Open() {
    const ipAddress = document.getElementById("ipAddress").value;
    const port = document.getElementById("port").value;
    const iconType = document.getElementById("IconType").value;
    const UR = document.getElementById("UR").value;
    if (ipAddress && port) {
        window.location.href = `app/?ip=${ipAddress}&port=${port}&iconType=${iconType}&UR=${UR}`;
    } else {
        alert("Please find a client first.");
    }
}