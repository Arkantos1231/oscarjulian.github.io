// English is the page's own text. Spanish and Portuguese follow the visitor's location.
(function(){
    var texts = {
        "Menu": ["Menú", "Menu"],
        "Language": ["Idioma", "Idioma"],
        "Start": ["Inicio", "Início"],
        "About me": ["Sobre mí", "Sobre mim"],
        "Portfolio": ["Portafolio", "Portfólio"],
        "Skills": ["Habilidades", "Habilidades"],
        "Contact": ["Contacto", "Contato"],
        "Welcome": ["Bienvenido", "Bem-vindo"],
        "I'm": ["Soy", "Sou"],
        "Hi, I'm": ["Hola, soy", "Olá, sou"],
        "Senior DevOps & Web Developer · Desktop and mobile apps": ["DevOps y desarrollador web senior · Apps de escritorio y móviles", "DevOps e desenvolvedor web sênior · Apps para desktop e celular"],
        "Go to Portfolio": ["Ver portafolio", "Ver portfólio"],
        "Contact me": ["Contáctame", "Fale comigo"],
        "I am a senior DevOps and web developer. I have over 5 years of experience building websites and apps, and running the servers behind them.": ["Soy DevOps y desarrollador web senior. Tengo más de 5 años de experiencia creando sitios web y aplicaciones, y administrando los servidores que los sostienen.", "Sou DevOps e desenvolvedor web sênior. Tenho mais de 5 anos de experiência criando sites e aplicativos e administrando os servidores por trás deles."],
        "I can take a project from the first screen to a running server: build it, deploy it and keep it fast and stable. I communicate clearly in English and Spanish.": ["Puedo llevar un proyecto desde la primera pantalla hasta el servidor en funcionamiento: construirlo, desplegarlo y mantenerlo rápido y estable. Me comunico con claridad en inglés y español.", "Posso levar um projeto da primeira tela até o servidor no ar: construir, publicar e manter rápido e estável. Comunico-me com clareza em inglês e espanhol."],
        "Work experience": ["Experiencia", "Experiência"],
        "Pausi desktop app: minigame levels and rewards": ["App de escritorio de Pausi: niveles y recompensas de minijuegos", "App de desktop do Pausi: níveis e recompensas dos minijogos"],
        "Pausi desktop app: exercise catalog": ["App de escritorio de Pausi: catálogo de ejercicios", "App de desktop do Pausi: catálogo de exercícios"],
        "Pausi desktop app: rewards store": ["App de escritorio de Pausi: tienda de recompensas", "App de desktop do Pausi: loja de recompensas"],
        "Pausi Android app: home screen": ["App Android de Pausi: pantalla de inicio", "App Android do Pausi: tela inicial"],
        "Pausi screenshots": ["Capturas de Pausi", "Capturas do Pausi"],
        "Close": ["Cerrar", "Fechar"],
        "Previous image": ["Imagen anterior", "Imagem anterior"],
        "Next image": ["Imagen siguiente", "Próxima imagem"],
        "Featured project": ["Proyecto destacado", "Projeto em destaque"],
        "An active-breaks app for office and remote workers, with guided exercises, minigames, rewards and tools for companies.": ["Una app de pausas activas para personas que trabajan en oficina o en remoto, con ejercicios guiados, minijuegos, recompensas y herramientas para empresas.", "Um app de pausas ativas para quem trabalha no escritório ou remotamente, com exercícios guiados, minijogos, recompensas e ferramentas para empresas."],
        "It is our own product. I lead its design, development and infrastructure, working with a partner.": ["Es un producto propio. Lidero su diseño, desarrollo e infraestructura junto a un socio.", "É um produto próprio. Lidero o design, o desenvolvimento e a infraestrutura, junto com um parceiro."],
        "Rust desktop app": ["App de escritorio en Rust", "App de desktop em Rust"],
        "Visit pausiapp.com": ["Visitar pausiapp.com", "Visitar pausiapp.com"],
        "Projects": ["Proyectos", "Projetos"],
        "Previous project": ["Proyecto anterior", "Projeto anterior"],
        "Next project": ["Proyecto siguiente", "Próximo projeto"],
        "View all projects": ["Ver todos los proyectos", "Ver todos os projetos"],
        "Own product · Flutter & Rust": ["Producto propio · Flutter y Rust", "Produto próprio · Flutter e Rust"],
        "Web Development & DevOps": ["Desarrollo web y DevOps", "Desenvolvimento web e DevOps"],
        "Theme and Web development": ["Desarrollo web y de temas", "Desenvolvimento web e de temas"],
        "Web and Plugin development": ["Desarrollo web y de plugins", "Desenvolvimento web e de plugins"],
        "Theme, Web and Plugin development": ["Desarrollo web, de temas y plugins", "Desenvolvimento web, de temas e plugins"],
        "Plugin, Theme, API integration and Web development": ["Desarrollo web, de temas, plugins e integración de APIs", "Desenvolvimento web, de temas, plugins e integração de APIs"],
        "Web development": ["Desarrollo web", "Desenvolvimento web"],
        "Mobile & desktop apps": ["Apps móviles y de escritorio", "Apps para celular e desktop"],
        "Backend & data": ["Backend y datos", "Backend e dados"],
        "API integrations": ["Integración de APIs", "Integração de APIs"],
        "DevOps & servers": ["DevOps y servidores", "DevOps e servidores"],
        "Websites": ["Sitios web", "Sites"],
        "Full name": ["Nombre completo", "Nome completo"],
        "Email": ["Correo", "E-mail"],
        "Topic...": ["Asunto...", "Assunto..."],
        "Topic": ["Asunto", "Assunto"],
        "Your message...": ["Tu mensaje...", "Sua mensagem..."],
        "Your message": ["Tu mensaje", "Sua mensagem"],
        "Submit": ["Enviar", "Enviar"],
        "All rights reserved -": ["Todos los derechos reservados -", "Todos os direitos reservados -"],
        "Portfolio | OJO Web Development": ["Portafolio | OJO Web Development", "Portfólio | OJO Web Development"],
        "OJO Web Development": ["OJO Web Development", "OJO Web Development"],
        "Oscar Julian Obando: Senior DevOps and web developer, and desktop and mobile app developer.": ["Oscar Julian Obando: DevOps y desarrollador web senior, y desarrollador de apps de escritorio y móviles.", "Oscar Julian Obando: DevOps e desenvolvedor web sênior, e desenvolvedor de apps para desktop e celular."],
        "Chat with me on WhatsApp": ["Escríbeme por WhatsApp", "Fale comigo no WhatsApp"],
        "Hi Oscar, I saw your portfolio and I would like to talk.": ["Hola Oscar, vi tu portafolio y quiero hablar contigo.", "Olá Oscar, vi seu portfólio e quero conversar."],
        "\u2757 Please complete the CAPTCHA.": ["\u2757 Completa el CAPTCHA.", "\u2757 Complete o CAPTCHA."],
        "Sending...": ["Enviando...", "Enviando..."],
        "\u2705 Your message has been sent!": ["\u2705 ¡Tu mensaje fue enviado!", "\u2705 Sua mensagem foi enviada!"],
        "\u274C Error sending message. Try again later.": ["\u274C No se pudo enviar. Intenta más tarde.", "\u274C Não foi possível enviar. Tente mais tarde."]
    };
    var spanish = /^(America\/(Bogota|Lima|Guayaquil|Caracas|La_Paz|Santiago|Punta_Arenas|Asuncion|Montevideo|Buenos_Aires|Cordoba|Argentina\/.+|Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana|Guatemala|El_Salvador|Tegucigalpa|Managua|Costa_Rica|Panama|Havana|Santo_Domingo|Puerto_Rico)|Europe\/Madrid|Atlantic\/Canary|Africa\/(Ceuta|Malabo)|Pacific\/Galapagos)$/;
    var portuguese = /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Maceio|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Porto_Acre|Araguaina|Santarem|Noronha|Eirunepe)|Europe\/Lisbon|Atlantic\/(Azores|Madeira|Cape_Verde)|Africa\/Luanda)$/;
    var lang = "en";

    window.translate = function(text){
        var entry = texts[text];
        return entry && lang !== "en" ? entry[lang === "es" ? 0 : 1] : text;
    };

    function detect(){
        try {
            var saved = localStorage.getItem("lang");
            if (saved === "en" || saved === "es" || saved === "pt") return saved;
        } catch (e) {}
        var zone = "";
        try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
        return spanish.test(zone) ? "es" : portuguese.test(zone) ? "pt" : "en";
    }

    // Keep the English original on each node so the language can change back
    function swap(node, key, read, write){
        var originals = node.i18n || (node.i18n = {});
        if (!(key in originals)){
            var found = read().replace(/\s+/g, " ").trim();
            if (!texts.hasOwnProperty(found)) return;
            originals[key] = {english: found, raw: read()};
        }
        var original = originals[key];
        write(original.raw.replace(/^(\s*)[\s\S]*?(\s*)$/, function(all, before, after){
            return before + window.translate(original.english) + after;
        }));
    }

    function apply(next){
        lang = next;
        document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;

        var walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function(node){
            swap(node, "text", function(){ return node.nodeValue; }, function(value){ node.nodeValue = value; });
        });

        document.querySelectorAll("[alt], [placeholder], [aria-label], [title], meta[name=description]").forEach(function(el){
            ["alt", "placeholder", "aria-label", "title", "content"].forEach(function(name){
                if (el.hasAttribute(name)) swap(el, name, function(){ return el.getAttribute(name); }, function(value){ el.setAttribute(name, value); });
            });
        });

        var bubble = document.querySelector(".chat-bubble");
        bubble.href = "https://wa.me/573228928385?text=" + encodeURIComponent(window.translate("Hi Oscar, I saw your portfolio and I would like to talk."));

        document.querySelectorAll(".langs button").forEach(function(button){
            button.setAttribute("aria-pressed", button.dataset.lang === lang);
        });
    }

    document.querySelectorAll(".langs button").forEach(function(button){
        button.addEventListener("click", function(){
            try { localStorage.setItem("lang", button.dataset.lang); } catch (e) {}
            apply(button.dataset.lang);
        });
    });

    apply(detect());
})();
