document.addEventListener('DOMContentLoaded', function () {
    // --- Copy Button for Code Blocks ---
    // Why: This improves the user experience by allowing students to easily copy code.
    const preBlocks = document.querySelectorAll('pre');
    preBlocks.forEach(pre => {
        const code = pre.querySelector('code');
        if (code) {
            const copyButton = document.createElement('button');
            copyButton.className = 'copy-btn';
            copyButton.textContent = 'Copy';
            pre.appendChild(copyButton);

            copyButton.addEventListener('click', () => {
                const textToCopy = code.innerText;
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // HCI Principle: Provide clear feedback.
                    copyButton.textContent = 'Copied!';
                    setTimeout(() => {
                        copyButton.textContent = 'Copy';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            });
        }
    });

    // --- Collapsible Table of Contents ---
    // Why: A ToC helps users navigate a long document. Making it collapsible keeps the UI clean.
    const tocTarget = document.getElementById('toc');
    if (tocTarget) {
        const tocTitle = document.createElement('h2');
        tocTitle.textContent = 'Table of Contents';
        const tocToggle = document.createElement('span');
        tocToggle.id = 'toc-toggle';
        tocToggle.textContent = ' [hide]';
        tocTitle.appendChild(tocToggle);
        
        const tocList = document.createElement('ul');
        tocList.id = 'toc-list';

        // What: Find all h2 and h3 headings in the document.
        const headings = document.querySelectorAll('h2, h3');
        headings.forEach(heading => {
            // Don't add the ToC title to the ToC itself.
            if (heading.textContent === 'Table of Contents') return;

            const listItem = document.createElement('li');
            const link = document.createElement('a');
            
            // What: Create a unique ID for each heading so we can link to it.
            const id = heading.textContent.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
            heading.id = id;
            
            link.href = `#${id}`;
            link.textContent = heading.textContent;
            
            // How: Indent subheadings for better visual hierarchy.
            if (heading.tagName === 'H3') {
                listItem.style.paddingLeft = '20px';
            }
            
            listItem.appendChild(link);
            tocList.appendChild(listItem);
        });

        // Only add the ToC if we found some headings.
        if (tocList.children.length > 0) {
            tocTarget.appendChild(tocTitle);
            tocTarget.appendChild(tocList);
        }

        tocToggle.addEventListener('click', () => {
            const isHidden = tocList.style.display === 'none';
            tocList.style.display = isHidden ? '' : 'none';
            tocToggle.textContent = isHidden ? ' [show]' : ' [hide]';
        });
    }
});
