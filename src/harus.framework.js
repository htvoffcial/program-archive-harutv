/*
top.harumlなど
tite:トップ
description:トップページです。
<div>
<h1>トップページ</h1>
<p>トップページの内容です。</p>
<a href="about.haruml">次のページへ</a>
</div>
*/

//上のようなコードで起動できるSPAフレームワークを書く！(.harumlはスクリプトでfetchする)
class HarusFramework {
    constructor(root_node, options) {
        this.root_node = root_node;
        this.options = options || {};
        this.current_page = null;
    }

    start() {
        window.addEventListener('popstate', (event) => {
            const page = event.state ? event.state.page : this.options.startpage;
            this.loadPage(page, false);
        });

        this.root_node.addEventListener('click', (event) => {
            const link = event.target.closest('a[href]');
            if (!link) {
                return;
            }

            const href = link.getAttribute('href');
            if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) {
                return;
            }

            event.preventDefault();
            this.loadPage(href, true);
        });

        const initial_page = this.options.startpage || 'index.haruml';
        this.loadPage(initial_page, false);
    }

    async loadPage(page, pushState = true) {
        try {
            const response = await fetch(page);
            if (!response.ok) {
                throw new Error(`Failed to load page: ${response.statusText}`);
            }
            const html = await response.text();
           /* this.root_node.innerHTML = html;
            this.current_page = page;*/
            // タイトル(title:〜)と説明(description:〜)を抽出して現在のtitleの先頭に追記と、meta descriptionを更新
            const titleMatch = html.match(/title:(.+)/);
            const descriptionMatch = html.match(/description:(.+)/);
            const title = titleMatch ? titleMatch[1].trim() : '';
            const description = descriptionMatch ? descriptionMatch[1].trim() : '';

            document.title = title ? `${title} ${document.title}` : document.title;

            let metaDescription = document.querySelector('meta[name="description"]');
            if (!metaDescription) {
                metaDescription = document.createElement('meta');
                metaDescription.name = 'description';
                document.head.appendChild(metaDescription);
            }
            metaDescription.content = description;
            //クリーンなHTMLを抽出して表示
            const cleanHtml = html.replace(/^(title|description):.+$/gm, '').trim();
            this.root_node.innerHTML = cleanHtml;
            this.current_page = page;

            if (pushState) {
                history.pushState({ page }, '', page);
            }
        } catch (error) {
            console.error(error);
            this.root_node.innerHTML = `<p>Error loading page: ${error.message}</p>`;
        }
    }
}


