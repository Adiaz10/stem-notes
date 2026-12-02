
export default function remarkNumbering() {

    return function (tree) {

        let lessonNumber = null;

        const counters = {};

        function walk(node, callback) {
            callback(node);

            if (node.children) {
                node.children.forEach(child => {
                    walk(child, callback);
                });
            }
        }

        function getText(node) {
            if (typeof node.value === 'string') {
                return node.value;
            }

            return (node.children || [])
                .map(getText)
                .join('');
        }

        // Identify the lesson number from its heading.

        walk(tree, node => {

            if (
                lessonNumber === null &&
                node.type === 'heading' &&
                node.depth === 1
            ) {
                const heading = getText(node);

                const match = heading.match(
                    /^(\d+\.\d+)\.?(?:\s|$)/
                );

                if (match) {
                    lessonNumber = match[1];
                }
            }
        });

        if (!lessonNumber) return;

        // Automatically number mathematical blocks.

        walk(tree, node => {

            if (
                node.type !== 'mdxJsxFlowElement' ||
                node.name !== 'MathBlock'
            ) {
                return;
            }

            const typeAttribute = node.attributes.find(
                attribute => attribute.name === 'type'
            );

            const type = typeAttribute?.value;

            if (
                typeof type !== 'string' ||
                type === 'proof'
            ) {
                return;
            }

            counters[type] = (counters[type] || 0) + 1;

            const number =
                `${lessonNumber}.${counters[type]}`;

            // Replace any existing manual number.

            node.attributes = node.attributes.filter(
                attribute => attribute.name !== 'number'
            );

            node.attributes.push({
                type: 'mdxJsxAttribute',
                name: 'number',
                value: number
            });
        });
    };
}
