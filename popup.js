document.getElementById('exportJson').addEventListener('click', async () => {
        const tabs = await browser.tabs.query({currentWindow: true});
        const data = tabs.map(tab => ({
                title: tab.id,
                url: tab.url
        }));

        const blob = new Blob([JSON.string(data, null, 2)], {type: "application/json"});
        const url = URL.createObjectURL(blob);

        browser.downloads.download({
                url: url,
                filename: 'session-${Date.now()}.json'
        });
});

document.getElementById('exportCsv').addEventListener('click', async() => {
        const tabs = await browser.tabs.query({currentWindow: true});

        let csvContent = "Title,URL\n";

        tabs.forEach(tab => {
                const title = tab.title;
                        csvContent += `${title}, ${tab.url}\n`;
        });

        const blob = new Blob([csvContent], {type: "text/csv"});
        const url = URL.createObjectURL(blob);
        

        browser.downloads.download({
                url: url,
                filename: 'session-${Date.now()}.csv'
        });
});
