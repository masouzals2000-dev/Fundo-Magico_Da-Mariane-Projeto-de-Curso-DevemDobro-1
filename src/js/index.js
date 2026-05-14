document.addEventListener("DOMContentLoaded", function() { 
    const form = document.querySelector(".form-group");
    const textarea = document.getElementById("description");

    function setLoading(isLoading){
        const buttonSpan = document.querySelector(".btn-magic span");

        if(isLoading) {
            buttonSpan.innerHTML = "Gerando Background ..."
        } else {
            buttonSpan.innerHTML = "Gerar Background Mágico";
        }
    }

    function applyGeneratedPreview(html, css) {
         const preview = document.getElementById("preview-section");
       
        preview.style.display = "block";
        preview.innerHTML = html;

        const previousStyle = document.getElementById("dynamic-style");
        if (previousStyle) previousStyle.remove();
        if (css) {
            const styleElement = document.createElement("style");
            styleElement.id = "dynamic-style";
            styleElement.textContent = css;
            document.head.appendChild(styleElement);
        }
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        // CORRETO
        const description = textarea.value.trim();

        if(!description) {
            return;
        }
        
        setLoading(true);

        try {
            const response = await fetch(
                "https://pandinhaa2000.app.n8n.cloud/webhook/6d8090c3-95b5-4656-a0c4-0df75398fc72",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ description })
                });

                const data = await response.json();

                const htmlCode = document.getElementById("html-code");
                 const cssCode = document.getElementById("css-code");
                 

                htmlCode.textContent = data.html || "";
                cssCode.textContent = data.css || "";
                
                applyGeneratedPreview(data.html, data.css);
             } catch (error) {
            console.log("Erro ao gerar fundo:", err);

            htmlCode.textContent = "Não foi possível gerar o fundo.";

            cssCode.textContent = " Não conseegui gerar o CSS. Tente novamente.";

            preview.innerHTML = "";
        } finally {
            setLoading(false);
        }
    });
});
