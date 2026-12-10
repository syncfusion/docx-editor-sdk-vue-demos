// Some samples use TypeScript syntax inside a plain <script> block. Mark such blocks as lang="ts"
// before vue-loader reads them, so they are compiled by the TypeScript pipeline.
const TS_SYNTAX = /^\s*interface\s+\w+|^\s*type\s+\w+\s*=|\]\s+as\s+\w+/m;

module.exports = function (source) {
    return source.replace(/<script>([\s\S]*?)<\/script>/, function (match, body) {
        return TS_SYNTAX.test(body) ? '<script lang="ts">' + body + '</script>' : match;
    });
};
