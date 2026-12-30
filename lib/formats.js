'use strict';

/* eslint func-style: 0 */ // VerifyScript reads contracts on function declarations

var replace = String.prototype.replace;
var percentTwenties = /%20/g;

var Format = {
    RFC1738: 'RFC1738',
    RFC3986: 'RFC3986',
    WHATWG: 'WHATWG'
};

function encodedSpacesToPlus(value) {
    return value.replace(/%20/g, '+');
}

// a custom encoder can return a value that is not a string
var formatPlus = function (value) {
    return typeof value === 'string' ? encodedSpacesToPlus(value) : replace.call(value, percentTwenties, '+');
};

function formatRFC3986(value) {
    return String(value);
}

module.exports = {
    'default': Format.RFC3986,
    formatters: {
        RFC1738: formatPlus,
        RFC3986: formatRFC3986,
        WHATWG: formatPlus
    },
    RFC1738: Format.RFC1738,
    RFC3986: Format.RFC3986,
    WHATWG: Format.WHATWG
};
