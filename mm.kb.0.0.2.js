/**
 * Myanmar Font Tools - Keyboard Input
 *
 * Provides Myanmar keyboard mapping and input handling for text fields.
 * Maps ASCII key codes to Myanmar Unicode characters.
 *
 * @fileoverview Myanmar keyboard input handling with jQuery plugin
 * @version 0.0.2
 */

(function($) {
    'use strict';

    /** @type {string} Current consonant character */
    var consonant = '';

    /** @type {string} Current vowel character */
    var vowel = '';

    /** @type {string} Dependent consonant sign */
    var dcsign = '';

    /** @type {string} Dependent vowel sign */
    var dvsign = '';

    /** @type {boolean} Vowel trigger flag (tha way hto detected) */
    var vt = false;

    /** @type {boolean} Consonant trigger flag */
    var ct = false;

    /** @type {string} Last output buffer */
    var lo = '';

    /**
     * jQuery plugin to enable Myanmar keyboard on input elements.
     * @returns {jQuery} jQuery object for chaining
     */
    $.fn.mmkb = function() {
        return this.each(function() {
            var $this = $(this);
            $this.bind({
                /**
                 * Handles keypress events and converts to Myanmar characters.
                 * @param {jQuery.Event} e - The keypress event
                 */
                keypress: function(e) {
                    var charCode = e.charCode;

                    if (charCode !== 0) {
                        var shiftedCharCode = asc2mm3(charCode);
                        var shiftedChar = String.fromCharCode(shiftedCharCode);

                        if (vt) {
                            if (ct) {
                                // Dependent consonant signs (4155-4158)
                                if (shiftedCharCode >= 4155 && shiftedCharCode <= 4158) {
                                    dcsign = shiftedChar;
                                } else if (shiftedCharCode >= 4139 && shiftedCharCode <= 4149 && shiftedCharCode !== 4145) {
                                    // Dependent vowel signs (4139-4149, excluding 4145)
                                    dvsign = shiftedChar;
                                } else {
                                    $($this).append(shiftedChar);
                                    $($this).val($($this).text());

                                    // Check for tha way hto to continue vowel handling
                                    if (shiftedCharCode === 4145) {
                                        vt = true;
                                        vowel = shiftedChar;
                                    } else {
                                        vt = false;
                                    }
                                    ct = false;
                                    consonant = '';
                                    dcsign = '';
                                    dvsign = '';
                                    return false;
                                }

                                vt = false;
                                ct = false;
                                lo = consonant + dcsign + vowel + dvsign;
                                consonant = '';
                                dcsign = '';
                                dvsign = '';
                                vowel = '';
                            } else {
                                // Check for consonant characters (4096-4128) or tha gyi (4159)
                                if ((shiftedCharCode >= 4096 && shiftedCharCode <= 4128) || shiftedCharCode === 4159) {
                                    ct = true;
                                    consonant = shiftedChar;
                                    lo = consonant + dcsign + vowel;
                                }
                            }

                            var text = $($this).text();
                            text = text.substring(0, text.length - (lo.length - 1));
                            text = text + lo;
                            lo = '';
                            $($this).text(text);
                            $($this).val($($this).text());
                            return false;
                        } else if (shiftedCharCode === 4145) {
                            // Tha way hto (4145) comes before consonant in Myanmar typing
                            // This triggers logical order input mode
                            vowel = shiftedChar;
                            vt = true;
                            $($this).append(shiftedChar);
                            $($this).val($($this).text());
                            return false;
                        } else {
                            $($this).append(shiftedChar);
                            $($this).val($($this).text());
                        }
                        return false;
                    } else {
                        return true;
                    }
                },

                /**
                 * Handles keydown events for backspace support.
                 * @param {jQuery.Event} e - The keydown event
                 */
                keydown: function(e) {
                    // Handle backspace
                    if (e.keyCode === 8 && $($this).text().length > 0) {
                        var newText = $($this).text().substring(0, $($this).text().length - 1);
                        $($this).text(newText);
                    }
                }
            });
        });
    };

    /**
     * jQuery plugin to disable Myanmar keyboard on input elements.
     * @returns {jQuery} jQuery object for chaining
     */
    $.fn.unbindMmkb = function() {
        return this.each(function() {
            var $this = $(this);
            $this.unbind('keydown');
            $this.unbind('keypress');
        });
    };

    /**
     * Converts ASCII character code to Myanmar Unicode character code.
     *
     * @param {number} charCode - ASCII character code
     * @returns {number} Myanmar Unicode character code, or original if no mapping exists
     */
    function asc2mm3(charCode) {
        switch (charCode) {
            // Space
            case 32:
                break;
            // ! -> da yin gauk
            case 33:
                charCode = 4109;
                break;
            // "
            case 34:
                break;
            // # -> ei
            case 35:
                charCode = 4175;
                break;
            // $ -> da yin hmoke (double headed)
            case 36:
                charCode = 4179;
                break;
            // % -> tha way hto
            case 37:
                charCode = 4180;
                break;
            // & -> ya kauk
            case 38:
                charCode = 4123;
                break;
            // '
            case 39:
                break;
            // ( )
            case 40:
            case 41:
                break;
            // +
            case 43:
                break;
            // , .
            case 44:
            case 46:
                break;
            // /
            case 47:
                break;
            // Numbers 0-9 -> Myanmar digits
            case 48:
                charCode = 4160;
                break;
            case 49:
                charCode = 4161;
                break;
            case 50:
                charCode = 4162;
                break;
            case 51:
                charCode = 4163;
                break;
            case 52:
                charCode = 4164;
                break;
            case 53:
                charCode = 4165;
                break;
            case 54:
                charCode = 4166;
                break;
            case 55:
                charCode = 4167;
                break;
            case 56:
                charCode = 4168;
                break;
            case 57:
                charCode = 4169;
                break;
            // : -> ga nge
            case 58:
                charCode = 4098;
                break;
            // ; -> wit sa pauk
            case 59:
                charCode = 4152;
                break;
            // < -> poke ka lay
            case 60:
                charCode = 4170;
                break;
            // =
            case 61:
                break;
            // > -> poke ma
            case 62:
                charCode = 4171;
                break;
            // ?
            case 63:
                break;
            // @ -> da yin hmoke (reverse)
            case 64:
                charCode = 4171;
                break;
            // Uppercase letters
            // A -> ba htet chike
            case 65:
                charCode = 4119;
                break;
            // B -> ba gone
            case 66:
                charCode = 4122;
                break;
            // C -> ga gyi
            case 67:
                charCode = 4099;
                break;
            // D -> lone gyi tin san khat
            case 68:
                charCode = 4142;
                break;
            // E -> ka gyi
            case 69:
                charCode = 4131;
                break;
            // F -> wa on top
            case 70:
                charCode = 4153;
                break;
            // G -> wa swe
            case 71:
                charCode = 4157;
                break;
            // H -> thay thay tin
            case 72:
                charCode = 4150;
                break;
            // I -> ywaye
            case 73:
                charCode = 4173;
                break;
            // J -> nauk pyit
            case 74:
                charCode = 4146;
                break;
            // K -> da dway
            case 75:
                charCode = 4114;
                break;
            // L -> da wat chike
            case 76:
                charCode = 4115;
                break;
            // M -> at kha yar 'au'
            case 77:
                charCode = 4134;
                break;
            // N -> nya lay
            case 78:
                charCode = 4105;
                break;
            // O -> tha gyi
            case 79:
                charCode = 4159;
                break;
            // P -> na gyi
            case 80:
                charCode = 4111;
                break;
            // Q -> za myin swe
            case 81:
                charCode = 4104;
                break;
            // R -> la gaung
            case 82:
                charCode = 4174;
                break;
            // S -> ha hto
            case 83:
                charCode = 4158;
                break;
            // T -> eei
            case 84:
                charCode = 4132;
                break;
            // U -> oop
            case 85:
                charCode = 4133;
                break;
            // V -> la kyi
            case 86:
                charCode = 4128;
                break;
            // W -> wa lone
            case 87:
                charCode = 4125;
                break;
            // X -> hta win bae
            case 88:
                charCode = 4108;
                break;
            // Y -> da yin kauk
            case 89:
                charCode = 4172;
                break;
            // Z -> za gwel
            case 90:
                charCode = 4103;
                break;
            // [ -> ha
            case 91:
                charCode = 4127;
                break;
            // \
            case 92:
                break;
            // ] -> tha yet yit
            case 93:
                charCode = 4137;
                break;
            // ^
            case 94:
                charCode = 4181;
                break;
            // _
            case 95:
                break;
            // `
            case 96:
                charCode = 4176;
                break;
            // Lowercase letters
            // a -> tha way hto
            case 97:
                charCode = 4145;
                break;
            // b -> ba gone
            case 98:
                charCode = 4120;
                break;
            // c -> kha khway
            case 99:
                charCode = 4097;
                break;
            // d -> lone kyi tin
            case 100:
                charCode = 4141;
                break;
            // e -> na nge
            case 101:
                charCode = 4116;
                break;
            // f -> ah thak
            case 102:
                charCode = 4154;
                break;
            // g -> mauk cha
            case 103:
                charCode = 4139;
                break;
            // h -> auk ka myint
            case 104:
                charCode = 4151;
                break;
            // i -> nga
            case 105:
                charCode = 4100;
                break;
            // j -> ya yit
            case 106:
                charCode = 4156;
                break;
            // k -> ta chanung kin
            case 107:
                charCode = 4143;
                break;
            // l -> hnit chanung kin
            case 108:
                charCode = 4144;
                break;
            // m -> yay cha
            case 109:
                charCode = 4140;
                break;
            // n -> nya
            case 110:
                charCode = 4106;
                break;
            // o -> tha
            case 111:
                charCode = 4126;
                break;
            // p -> sa lone
            case 112:
                charCode = 4101;
                break;
            // q -> sa lain
            case 113:
                charCode = 4102;
                break;
            // r -> ma
            case 114:
                charCode = 4121;
                break;
            // s -> ya pint
            case 115:
                charCode = 4155;
                break;
            // t -> aa
            case 116:
                charCode = 4129;
                break;
            // u -> ka gyi
            case 117:
                charCode = 4096;
                break;
            // v -> la
            case 118:
                charCode = 4124;
                break;
            // w -> ta win pu
            case 119:
                charCode = 4112;
                break;
            // x -> hta sin htoo
            case 120:
                charCode = 4113;
                break;
            // y -> pa sauk
            case 121:
                charCode = 4117;
                break;
            // z -> pha wat htoke
            case 122:
                charCode = 4118;
                break;
            // { -> a
            case 123:
                charCode = 4135;
                break;
            // |
            case 124:
                break;
            // } -> awww
            case 125:
                charCode = 4138;
                break;
            // ~
            case 126:
                charCode = 4177;
                break;
            // pound sign -> ta ta lin chake
            case 163:
                charCode = 4107;
                break;
            default:
                // No mapping, return original charCode
                break;
        }
        return charCode;
    }

})(jQuery);
