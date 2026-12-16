// Generated from azerbaijani.sbl by Snowball 3.2.1 - https://snowballstem.org/

// deno-lint-ignore-file ban-unused-ignore no-constant-condition no-empty prefer-const

const a_0 = [
    ["qaraba\u011F", -1],
    ["t\u00FCrkiy\u0259", -1]
];

const a_1 = [
    ["y", 2],
    ["\u011F", 1]
];

const /**@type {Array<number>}*/ g_vowel = [17, 65, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 32, 8, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

const /**@type {Array<number>}*/ g_back_vowel = [1, 64, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

const /**@type {Array<number>}*/ g_front_vowel = [17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 130, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16];

const /**@type {Array<number>}*/ g_ai_vowel = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

const /**@type {Array<number>}*/ g_ei_vowel = [17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16];

const /**@type {Array<number>}*/ g_ou_vowel = [65];

const /**@type {Array<number>}*/ g_round_front_vowel = [65];

const /**@type {Array<number>}*/ g_n_buffer_vowel = [17, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 130, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16];

const /**@type {Array<number>}*/ g_soft_vowel = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

import B from './base-stemmer.js'

export default class extends B {

    #I_p5/**@type {number}*/ = 0;
    #I_p4/**@type {number}*/ = 0;


    /** @return {boolean} */
    #r_n_buffer() {
        // deno-lint-ignore no-unused-labels
        lab0: {
            // deno-lint-ignore no-unused-labels
            lab1: {
                if (!(this.in_grouping_b(g_n_buffer_vowel, 101, 601))) break lab1;
                break lab0;
            }
            if (!(this.eq_s_b("ya"))) return false;
        }
        return true;
    }

    /** @return {boolean} */
    #r_possible_buffer() {
        // deno-lint-ignore no-unused-labels
        lab0: {
            const /**@type {number}*/ v_1 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                if (!(this.eq_s_b("s"))) break lab1;
                if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab1;
                break lab0;
            }
            this.c = this.limit - v_1;
            // deno-lint-ignore no-unused-labels
            lab2: {
                if (!(this.eq_s_b("y"))) break lab2;
                if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab2;
                break lab0;
            }
            this.c = this.limit - v_1;
            if (!(this.eq_s_b("n"))) return false;
            if (!this.#r_n_buffer()) return false;
        }
        return true;
    }

    /** @return {boolean} */
    #r_R_one() {
        // deno-lint-ignore no-unused-labels
        lab0: {
            const /**@type {number}*/ v_1 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                const /**@type {number}*/ v_2 = this.limit - this.c;
                if (!this.#r_possible_buffer()) break lab1;
                this.c = this.limit - v_2;
                if (/**@type {boolean}*/(this.#I_p5 > this.c)) break lab1;
                break lab0;
            }
            this.c = this.limit - v_1;
            {
                const /**@type {number}*/ v_3 = this.limit - this.c;
                // deno-lint-ignore no-unused-labels
                lab2: {
                    const /**@type {number}*/ v_4 = this.limit - this.c;
                    if (!this.#r_possible_buffer()) break lab2;
                    this.c = this.limit - v_4;
                    return false;
                }
                this.c = this.limit - v_3;
            }
            if (/**@type {boolean}*/(this.#I_p4 > this.c)) return false;
        }
        return true;
    }

    /** @return {boolean} */
    #r_A() {
        // deno-lint-ignore no-unused-labels
        lab0: {
            const /**@type {number}*/ v_1 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                if (!(this.eq_s_b("a"))) break lab1;
                const /**@type {number}*/ v_2 = this.limit - this.c;
                if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab1;
                if (!(this.in_grouping_b(g_back_vowel, 97, 305))) break lab1;
                this.c = this.limit - v_2;
                break lab0;
            }
            this.c = this.limit - v_1;
            if (!(this.eq_s_b("\u0259"))) return false;
            const /**@type {number}*/ v_3 = this.limit - this.c;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) return false;
            if (!(this.in_grouping_b(g_front_vowel, 101, 601))) return false;
            this.c = this.limit - v_3;
        }
        return true;
    }

    /** @return {boolean} */
    #r_I() {
        // deno-lint-ignore no-unused-labels
        lab0: {
            const /**@type {number}*/ v_1 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                if (!(this.eq_s_b("\u0131"))) break lab1;
                const /**@type {number}*/ v_2 = this.limit - this.c;
                if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab1;
                if (!(this.in_grouping_b(g_ai_vowel, 97, 305))) break lab1;
                this.c = this.limit - v_2;
                break lab0;
            }
            this.c = this.limit - v_1;
            // deno-lint-ignore no-unused-labels
            lab2: {
                if (!(this.eq_s_b("i"))) break lab2;
                const /**@type {number}*/ v_3 = this.limit - this.c;
                if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab2;
                if (!(this.in_grouping_b(g_ei_vowel, 101, 601))) break lab2;
                this.c = this.limit - v_3;
                break lab0;
            }
            this.c = this.limit - v_1;
            // deno-lint-ignore no-unused-labels
            lab3: {
                if (!(this.eq_s_b("u"))) break lab3;
                const /**@type {number}*/ v_4 = this.limit - this.c;
                if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab3;
                if (!(this.in_grouping_b(g_ou_vowel, 111, 117))) break lab3;
                this.c = this.limit - v_4;
                break lab0;
            }
            this.c = this.limit - v_1;
            if (!(this.eq_s_b("\u00FC"))) return false;
            const /**@type {number}*/ v_5 = this.limit - this.c;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) return false;
            if (!(this.in_grouping_b(g_round_front_vowel, 246, 252))) return false;
            this.c = this.limit - v_5;
        }
        return true;
    }

    /** @return {boolean} */
    #stem() {
        let /**@type {number}*/ a;
        let /**@type {boolean}*/ B_vowel_ending;
        let /**@type {number}*/ I_protect;
        let /**@type {number}*/ I_p2;
        // deno-lint-ignore no-unused-labels
        lab0: {
            const /**@type {number}*/ v_1 = this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                this.bra = this.c;
                if (!(this.eq_s("\u0131"))) break lab1;
                this.ket = this.c;
                this.slice_from("i");
            }
            this.c = v_1;
            const /**@type {number}*/ v_2 = this.c;
            // deno-lint-ignore no-unused-labels
            lab2: {
                while (true) {
                    const /**@type {number}*/ v_3 = this.c;
                    // deno-lint-ignore no-unused-labels
                    lab3: {
                        // deno-lint-ignore no-unused-labels
                        golab4: while (true)
                        {
                            const /**@type {number}*/ v_4 = this.c;
                            // deno-lint-ignore no-unused-labels
                            lab5: {
                                if (!(this.eq_s("i"))) break lab5;
                                this.bra = this.c;
                                if (!(this.eq_s("\u0307"))) break lab5;
                                this.ket = this.c;
                                this.slice_del();
                                this.c = v_4;
                                break golab4;
                            }
                            this.c = v_4;
                            if (this.c >= this.limit) break lab3;
                            this.c++;
                        }
                        continue;
                    }
                    this.c = v_3;
                    break;
                }
            }
            this.c = v_2;
        }
        B_vowel_ending = false;
        const /**@type {number}*/ v_5 = this.c;
        for (let /**@type {number}*/ v_6 = 2; v_6 > 0; v_6--)
        {
            if (!this.go_out_grouping(g_vowel, 97, 601)) return false;
            this.c++;
        }
        this.c = v_5;
        // deno-lint-ignore no-unused-labels
        lab6: {
            I_p2 = this.limit;
            this.#I_p4 = this.limit;
            this.#I_p5 = this.limit;
            const /**@type {number}*/ v_7 = this.c;
            // deno-lint-ignore no-unused-labels
            lab7: {
                if (this.c + 2 > this.limit) break lab7;
                this.c += 2;
                I_p2 = this.c;
            }
            this.c = v_7;
            const /**@type {number}*/ v_8 = this.c;
            // deno-lint-ignore no-unused-labels
            lab8: {
                if (this.c + 4 > this.limit) break lab8;
                this.c += 4;
                this.#I_p4 = this.c;
            }
            this.c = v_8;
            const /**@type {number}*/ v_9 = this.c;
            // deno-lint-ignore no-unused-labels
            lab9: {
                if (this.c + 5 > this.limit) break lab9;
                this.c += 5;
                this.#I_p5 = this.c;
            }
            this.c = v_9;
            I_protect = 0;
            const /**@type {number}*/ v_10 = this.c;
            // deno-lint-ignore no-unused-labels
            lab10: {
                if (this.find_among(a_0) === 0) break lab10;
                I_protect = this.c;
            }
            this.c = v_10;
            // deno-lint-ignore no-unused-labels
            lab11: {
                if (/**@type {boolean}*/(I_p2 >= I_protect)) break lab11;
                I_p2 = I_protect;
            }
            // deno-lint-ignore no-unused-labels
            lab12: {
                if (/**@type {boolean}*/(this.#I_p4 >= I_protect)) break lab12;
                this.#I_p4 = I_protect;
            }
            // deno-lint-ignore no-unused-labels
            lab13: {
                if (/**@type {boolean}*/(this.#I_p5 >= I_protect)) break lab13;
                this.#I_p5 = I_protect;
            }
        }
        this.limit_backward = this.c; this.c = this.limit;
        // deno-lint-ignore no-unused-labels
        lab14: {
            const /**@type {number}*/ v_11 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab15: {
                this.ket = this.c;
                if (!(this.eq_s_b("r"))) break lab15;
                if (!this.#r_I()) break lab15;
                if (!(this.eq_s_b("d"))) break lab15;
                if (/**@type {boolean}*/(I_p2 > this.c)) break lab15;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_11;
            const /**@type {number}*/ v_12 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab16: {
                this.ket = this.c;
                // deno-lint-ignore no-unused-labels
                lab17: {
                    const /**@type {number}*/ v_13 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab18: {
                        if (!(this.eq_s_b("k\u0131"))) break lab18;
                        const /**@type {number}*/ v_14 = this.limit - this.c;
                        if (!(this.eq_s_b("da"))) break lab18;
                        this.c = this.limit - v_14;
                        break lab17;
                    }
                    this.c = this.limit - v_13;
                    if (!(this.eq_s_b("ki"))) break lab16;
                    const /**@type {number}*/ v_15 = this.limit - this.c;
                    if (!(this.eq_s_b("d\u0259"))) break lab16;
                    this.c = this.limit - v_15;
                }
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_12;
            const /**@type {number}*/ v_16 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab19: {
                // deno-lint-ignore no-unused-labels
                lab20: {
                    const /**@type {number}*/ v_17 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab21: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab22: {
                            const /**@type {number}*/ v_18 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab23: {
                                if (!(this.eq_s_b("n"))) break lab23;
                                if (!this.#r_A()) break lab23;
                                if (!(this.eq_s_b("nd"))) break lab23;
                                break lab22;
                            }
                            this.c = this.limit - v_18;
                            // deno-lint-ignore no-unused-labels
                            lab24: {
                                if (!this.#r_A()) break lab24;
                                if (!(this.eq_s_b("nd"))) break lab24;
                                break lab22;
                            }
                            this.c = this.limit - v_18;
                            // deno-lint-ignore no-unused-labels
                            lab25: {
                                if (!(this.eq_s_b("n"))) break lab25;
                                if (!this.#r_I()) break lab25;
                                if (!(this.eq_s_b("n"))) break lab25;
                                break lab22;
                            }
                            this.c = this.limit - v_18;
                            // deno-lint-ignore no-unused-labels
                            lab26: {
                                if (!this.#r_A()) break lab26;
                                if (!(this.eq_s_b("n"))) break lab26;
                                break lab22;
                            }
                            this.c = this.limit - v_18;
                            if (!this.#r_I()) break lab21;
                            if (!(this.eq_s_b("n"))) break lab21;
                        }
                        this.bra = this.c;
                        const /**@type {number}*/ v_19 = this.limit - this.c;
                        // deno-lint-ignore no-unused-labels
                        lab27: {
                            const /**@type {number}*/ v_20 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab28: {
                                if (!this.#r_I()) break lab28;
                                if (!(this.eq_s_b("r"))) break lab28;
                                if (!this.#r_A()) break lab28;
                                if (!(this.eq_s_b("l"))) break lab28;
                                break lab27;
                            }
                            this.c = this.limit - v_20;
                            if (!this.#r_I()) break lab21;
                            // deno-lint-ignore no-unused-labels
                            lab29: {
                                const /**@type {number}*/ v_21 = this.limit - this.c;
                                // deno-lint-ignore no-unused-labels
                                lab30: {
                                    if (!(this.eq_s_b("s"))) break lab30;
                                    const /**@type {number}*/ v_22 = this.limit - this.c;
                                    if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab30;
                                    this.c = this.limit - v_22;
                                    break lab29;
                                }
                                this.c = this.limit - v_21;
                                const /**@type {number}*/ v_23 = this.limit - this.c;
                                if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab21;
                                this.c = this.limit - v_23;
                            }
                            if (/**@type {boolean}*/(I_p2 > this.c)) break lab21;
                        }
                        this.c = this.limit - v_19;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab20;
                    }
                    this.c = this.limit - v_17;
                    // deno-lint-ignore no-unused-labels
                    lab31: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab32: {
                            const /**@type {number}*/ v_24 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab33: {
                                if (!(this.eq_s_b("n"))) break lab33;
                                if (!this.#r_A()) break lab33;
                                if (!(this.eq_s_b("d"))) break lab33;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab33;
                                break lab32;
                            }
                            this.c = this.limit - v_24;
                            // deno-lint-ignore no-unused-labels
                            lab34: {
                                if (!this.#r_A()) break lab34;
                                if (!(this.eq_s_b("d"))) break lab34;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab34;
                                break lab32;
                            }
                            this.c = this.limit - v_24;
                            // deno-lint-ignore no-unused-labels
                            lab35: {
                                if (!this.#r_A()) break lab35;
                                if (!(this.eq_s_b("l"))) break lab35;
                                // deno-lint-ignore no-unused-labels
                                lab36: {
                                    const /**@type {number}*/ v_25 = this.limit - this.c;
                                    // deno-lint-ignore no-unused-labels
                                    lab37: {
                                        if (!(this.eq_s_b("y"))) break lab37;
                                        const /**@type {number}*/ v_26 = this.limit - this.c;
                                        if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab37;
                                        this.c = this.limit - v_26;
                                        if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab37;
                                        break lab36;
                                    }
                                    this.c = this.limit - v_25;
                                    const /**@type {number}*/ v_27 = this.limit - this.c;
                                    if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab35;
                                    this.c = this.limit - v_27;
                                    if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab35;
                                }
                                break lab32;
                            }
                            this.c = this.limit - v_24;
                            // deno-lint-ignore no-unused-labels
                            lab38: {
                                if (!(this.eq_s_b("n"))) break lab38;
                                if (!this.#r_I()) break lab38;
                                if (!(this.eq_s_b("n"))) break lab38;
                                const /**@type {number}*/ v_28 = this.limit - this.c;
                                if (!this.#r_n_buffer()) break lab38;
                                this.c = this.limit - v_28;
                                if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab38;
                                break lab32;
                            }
                            this.c = this.limit - v_24;
                            // deno-lint-ignore no-unused-labels
                            lab39: {
                                if (!this.#r_A()) break lab39;
                                if (!(this.eq_s_b("y"))) break lab39;
                                const /**@type {number}*/ v_29 = this.limit - this.c;
                                if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab39;
                                this.c = this.limit - v_29;
                                if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab39;
                                break lab32;
                            }
                            this.c = this.limit - v_24;
                            if (!this.#r_I()) break lab31;
                            if (!(this.eq_s_b("n"))) break lab31;
                            const /**@type {number}*/ v_30 = this.limit - this.c;
                            if (!this.#r_n_buffer()) break lab31;
                            this.c = this.limit - v_30;
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab31;
                        }
                        this.bra = this.c;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab20;
                    }
                    this.c = this.limit - v_17;
                    this.ket = this.c;
                    // deno-lint-ignore no-unused-labels
                    lab40: {
                        const /**@type {number}*/ v_31 = this.limit - this.c;
                        // deno-lint-ignore no-unused-labels
                        lab41: {
                            if (!(this.eq_s_b("n"))) break lab41;
                            if (!this.#r_I()) break lab41;
                            const /**@type {number}*/ v_32 = this.limit - this.c;
                            if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab41;
                            this.c = this.limit - v_32;
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab41;
                            break lab40;
                        }
                        this.c = this.limit - v_31;
                        if (!this.#r_A()) break lab19;
                        const /**@type {number}*/ v_33 = this.limit - this.c;
                        if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab19;
                        this.c = this.limit - v_33;
                        if (!this.#r_R_one()) break lab19;
                    }
                    this.bra = this.c;
                    this.slice_del();
                    B_vowel_ending = true;
                }
            }
            this.c = this.limit - v_16;
            const /**@type {number}*/ v_34 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab42: {
                // deno-lint-ignore no-unused-labels
                lab43: {
                    const /**@type {number}*/ v_35 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab44: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab45: {
                            const /**@type {number}*/ v_36 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab46: {
                                if (!this.#r_I()) break lab46;
                                if (!(this.eq_s_b("r"))) break lab46;
                                if (!this.#r_A()) break lab46;
                                if (!(this.eq_s_b("l"))) break lab46;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab46;
                                break lab45;
                            }
                            this.c = this.limit - v_36;
                            if (!this.#r_I()) break lab44;
                            if (!(this.eq_s_b("s"))) break lab44;
                            const /**@type {number}*/ v_37 = this.limit - this.c;
                            if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab44;
                            this.c = this.limit - v_37;
                            {
                                const /**@type {number}*/ v_38 = this.limit - this.c;
                                // deno-lint-ignore no-unused-labels
                                lab47: {
                                    const /**@type {number}*/ v_39 = this.limit - this.c;
                                    if (!(this.eq_s_b("\u015F\u00FCna"))) break lab47;
                                    this.c = this.limit - v_39;
                                    break lab44;
                                }
                                this.c = this.limit - v_38;
                            }
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab44;
                        }
                        this.bra = this.c;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab43;
                    }
                    this.c = this.limit - v_35;
                    this.ket = this.c;
                    if (!this.#r_I()) break lab42;
                    const /**@type {number}*/ v_40 = this.limit - this.c;
                    if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab42;
                    this.c = this.limit - v_40;
                    if (!this.#r_R_one()) break lab42;
                    this.bra = this.c;
                    this.slice_del();
                    B_vowel_ending = true;
                }
            }
            this.c = this.limit - v_34;
            const /**@type {number}*/ v_41 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab48: {
                this.ket = this.c;
                if (!(this.eq_s_b("r"))) break lab48;
                if (!this.#r_A()) break lab48;
                if (!(this.eq_s_b("l"))) break lab48;
                if (/**@type {boolean}*/(I_p2 > this.c)) break lab48;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_41;
            const /**@type {number}*/ v_42 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab49: {
                this.ket = this.c;
                // deno-lint-ignore no-unused-labels
                lab50: {
                    const /**@type {number}*/ v_43 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab51: {
                        if (!this.#r_A()) break lab51;
                        break lab50;
                    }
                    this.c = this.limit - v_43;
                    if (!this.#r_I()) break lab49;
                }
                const /**@type {number}*/ v_44 = this.limit - this.c;
                if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab49;
                this.c = this.limit - v_44;
                if (!this.#r_R_one()) break lab49;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_42;
        }
        const /**@type {number}*/ v_45 = this.limit - this.c;
        // deno-lint-ignore no-unused-labels
        lab52: {
            if (!B_vowel_ending) break lab52;
            this.ket = this.c;
            a = this.find_among_b(a_1);
            if (a === 0) break lab52;
            this.bra = this.c;
            if (/**@type {boolean}*/(I_protect > this.c)) break lab52;
            const /**@type {number}*/ v_46 = this.limit - this.c;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab52;
            this.c--;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab52;
            this.c--;
            this.c = this.limit - v_46;
            switch (a) {
                case 1: {
                    this.slice_from("q");
                    break;
                }
                case 2: {
                    const /**@type {number}*/ v_47 = this.limit - this.c;
                    if (!(this.in_grouping_b(g_soft_vowel, 105, 601))) break lab52;
                    this.c = this.limit - v_47;
                    this.slice_from("k");
                    break;
                }
            }
        }
        this.c = this.limit - v_45;
        this.c = this.limit_backward;
        return true;
    }

    /**@return{string}*/
    stem(/**@type {string}*/input) {
        this.setCurrent(input);
        this.#stem();
        return this.getCurrent();
    }

    stemWord = this.stem;
}

