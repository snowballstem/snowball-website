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

const /**@type {Array<number>}*/ g_soft_vowel = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 32, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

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
            if (!(this.eq_s_b("a"))) return false;
            if (!(this.eq_s_b("y"))) return false;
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
        B_vowel_ending = false;
        const /**@type {number}*/ v_1 = this.c;
        for (let /**@type {number}*/ v_2 = 2; v_2 > 0; v_2--)
        {
            if (!this.go_out_grouping(g_vowel, 97, 601)) return false;
            this.c++;
        }
        this.c = v_1;
        // deno-lint-ignore no-unused-labels
        lab0: {
            I_p2 = this.limit;
            this.#I_p4 = this.limit;
            this.#I_p5 = this.limit;
            const /**@type {number}*/ v_3 = this.c;
            // deno-lint-ignore no-unused-labels
            lab1: {
                if (this.c + 2 > this.limit) break lab1;
                this.c += 2;
                I_p2 = this.c;
            }
            this.c = v_3;
            const /**@type {number}*/ v_4 = this.c;
            // deno-lint-ignore no-unused-labels
            lab2: {
                if (this.c + 4 > this.limit) break lab2;
                this.c += 4;
                this.#I_p4 = this.c;
            }
            this.c = v_4;
            const /**@type {number}*/ v_5 = this.c;
            // deno-lint-ignore no-unused-labels
            lab3: {
                if (this.c + 5 > this.limit) break lab3;
                this.c += 5;
                this.#I_p5 = this.c;
            }
            this.c = v_5;
            I_protect = 0;
            const /**@type {number}*/ v_6 = this.c;
            // deno-lint-ignore no-unused-labels
            lab4: {
                if (this.find_among(a_0) === 0) break lab4;
                I_protect = this.c;
            }
            this.c = v_6;
            // deno-lint-ignore no-unused-labels
            lab5: {
                if (/**@type {boolean}*/(I_p2 >= I_protect)) break lab5;
                I_p2 = I_protect;
            }
            // deno-lint-ignore no-unused-labels
            lab6: {
                if (/**@type {boolean}*/(this.#I_p4 >= I_protect)) break lab6;
                this.#I_p4 = I_protect;
            }
            // deno-lint-ignore no-unused-labels
            lab7: {
                if (/**@type {boolean}*/(this.#I_p5 >= I_protect)) break lab7;
                this.#I_p5 = I_protect;
            }
        }
        this.limit_backward = this.c; this.c = this.limit;
        // deno-lint-ignore no-unused-labels
        lab8: {
            const /**@type {number}*/ v_7 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab9: {
                this.ket = this.c;
                if (!(this.eq_s_b("r"))) break lab9;
                if (!this.#r_I()) break lab9;
                if (!(this.eq_s_b("d"))) break lab9;
                if (/**@type {boolean}*/(I_p2 > this.c)) break lab9;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_7;
            const /**@type {number}*/ v_8 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab10: {
                this.ket = this.c;
                // deno-lint-ignore no-unused-labels
                lab11: {
                    const /**@type {number}*/ v_9 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab12: {
                        if (!(this.eq_s_b("\u0131"))) break lab12;
                        if (!(this.eq_s_b("k"))) break lab12;
                        const /**@type {number}*/ v_10 = this.limit - this.c;
                        if (!(this.eq_s_b("a"))) break lab12;
                        if (!(this.eq_s_b("d"))) break lab12;
                        this.c = this.limit - v_10;
                        break lab11;
                    }
                    this.c = this.limit - v_9;
                    if (!(this.eq_s_b("i"))) break lab10;
                    if (!(this.eq_s_b("k"))) break lab10;
                    const /**@type {number}*/ v_11 = this.limit - this.c;
                    if (!(this.eq_s_b("\u0259"))) break lab10;
                    if (!(this.eq_s_b("d"))) break lab10;
                    this.c = this.limit - v_11;
                }
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_8;
            const /**@type {number}*/ v_12 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab13: {
                // deno-lint-ignore no-unused-labels
                lab14: {
                    const /**@type {number}*/ v_13 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab15: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab16: {
                            const /**@type {number}*/ v_14 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab17: {
                                if (!(this.eq_s_b("n"))) break lab17;
                                if (!this.#r_A()) break lab17;
                                if (!(this.eq_s_b("d"))) break lab17;
                                if (!(this.eq_s_b("n"))) break lab17;
                                break lab16;
                            }
                            this.c = this.limit - v_14;
                            // deno-lint-ignore no-unused-labels
                            lab18: {
                                if (!this.#r_A()) break lab18;
                                if (!(this.eq_s_b("d"))) break lab18;
                                if (!(this.eq_s_b("n"))) break lab18;
                                break lab16;
                            }
                            this.c = this.limit - v_14;
                            // deno-lint-ignore no-unused-labels
                            lab19: {
                                if (!(this.eq_s_b("n"))) break lab19;
                                if (!this.#r_I()) break lab19;
                                if (!(this.eq_s_b("n"))) break lab19;
                                break lab16;
                            }
                            this.c = this.limit - v_14;
                            // deno-lint-ignore no-unused-labels
                            lab20: {
                                if (!this.#r_A()) break lab20;
                                if (!(this.eq_s_b("n"))) break lab20;
                                break lab16;
                            }
                            this.c = this.limit - v_14;
                            if (!this.#r_I()) break lab15;
                            if (!(this.eq_s_b("n"))) break lab15;
                        }
                        this.bra = this.c;
                        const /**@type {number}*/ v_15 = this.limit - this.c;
                        // deno-lint-ignore no-unused-labels
                        lab21: {
                            const /**@type {number}*/ v_16 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab22: {
                                if (!this.#r_I()) break lab22;
                                if (!(this.eq_s_b("r"))) break lab22;
                                if (!this.#r_A()) break lab22;
                                if (!(this.eq_s_b("l"))) break lab22;
                                break lab21;
                            }
                            this.c = this.limit - v_16;
                            if (!this.#r_I()) break lab15;
                            // deno-lint-ignore no-unused-labels
                            lab23: {
                                const /**@type {number}*/ v_17 = this.limit - this.c;
                                // deno-lint-ignore no-unused-labels
                                lab24: {
                                    if (!(this.eq_s_b("s"))) break lab24;
                                    const /**@type {number}*/ v_18 = this.limit - this.c;
                                    if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab24;
                                    this.c = this.limit - v_18;
                                    break lab23;
                                }
                                this.c = this.limit - v_17;
                                const /**@type {number}*/ v_19 = this.limit - this.c;
                                if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab15;
                                this.c = this.limit - v_19;
                            }
                            if (/**@type {boolean}*/(I_p2 > this.c)) break lab15;
                        }
                        this.c = this.limit - v_15;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab14;
                    }
                    this.c = this.limit - v_13;
                    // deno-lint-ignore no-unused-labels
                    lab25: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab26: {
                            const /**@type {number}*/ v_20 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab27: {
                                if (!(this.eq_s_b("n"))) break lab27;
                                if (!this.#r_A()) break lab27;
                                if (!(this.eq_s_b("d"))) break lab27;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab27;
                                break lab26;
                            }
                            this.c = this.limit - v_20;
                            // deno-lint-ignore no-unused-labels
                            lab28: {
                                if (!this.#r_A()) break lab28;
                                if (!(this.eq_s_b("d"))) break lab28;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab28;
                                break lab26;
                            }
                            this.c = this.limit - v_20;
                            // deno-lint-ignore no-unused-labels
                            lab29: {
                                if (!this.#r_A()) break lab29;
                                if (!(this.eq_s_b("l"))) break lab29;
                                // deno-lint-ignore no-unused-labels
                                lab30: {
                                    const /**@type {number}*/ v_21 = this.limit - this.c;
                                    // deno-lint-ignore no-unused-labels
                                    lab31: {
                                        if (!(this.eq_s_b("y"))) break lab31;
                                        const /**@type {number}*/ v_22 = this.limit - this.c;
                                        if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab31;
                                        this.c = this.limit - v_22;
                                        if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab31;
                                        break lab30;
                                    }
                                    this.c = this.limit - v_21;
                                    const /**@type {number}*/ v_23 = this.limit - this.c;
                                    if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab29;
                                    this.c = this.limit - v_23;
                                    if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab29;
                                }
                                break lab26;
                            }
                            this.c = this.limit - v_20;
                            // deno-lint-ignore no-unused-labels
                            lab32: {
                                if (!(this.eq_s_b("n"))) break lab32;
                                if (!this.#r_I()) break lab32;
                                if (!(this.eq_s_b("n"))) break lab32;
                                const /**@type {number}*/ v_24 = this.limit - this.c;
                                if (!this.#r_n_buffer()) break lab32;
                                this.c = this.limit - v_24;
                                if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab32;
                                break lab26;
                            }
                            this.c = this.limit - v_20;
                            // deno-lint-ignore no-unused-labels
                            lab33: {
                                if (!this.#r_A()) break lab33;
                                if (!(this.eq_s_b("y"))) break lab33;
                                const /**@type {number}*/ v_25 = this.limit - this.c;
                                if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab33;
                                this.c = this.limit - v_25;
                                if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab33;
                                break lab26;
                            }
                            this.c = this.limit - v_20;
                            if (!this.#r_I()) break lab25;
                            if (!(this.eq_s_b("n"))) break lab25;
                            const /**@type {number}*/ v_26 = this.limit - this.c;
                            if (!this.#r_n_buffer()) break lab25;
                            this.c = this.limit - v_26;
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab25;
                        }
                        this.bra = this.c;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab14;
                    }
                    this.c = this.limit - v_13;
                    this.ket = this.c;
                    // deno-lint-ignore no-unused-labels
                    lab34: {
                        const /**@type {number}*/ v_27 = this.limit - this.c;
                        // deno-lint-ignore no-unused-labels
                        lab35: {
                            if (!(this.eq_s_b("n"))) break lab35;
                            if (!this.#r_I()) break lab35;
                            const /**@type {number}*/ v_28 = this.limit - this.c;
                            if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab35;
                            this.c = this.limit - v_28;
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab35;
                            break lab34;
                        }
                        this.c = this.limit - v_27;
                        if (!this.#r_A()) break lab13;
                        const /**@type {number}*/ v_29 = this.limit - this.c;
                        if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab13;
                        this.c = this.limit - v_29;
                        if (!this.#r_R_one()) break lab13;
                    }
                    this.bra = this.c;
                    this.slice_del();
                    B_vowel_ending = true;
                }
            }
            this.c = this.limit - v_12;
            const /**@type {number}*/ v_30 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab36: {
                // deno-lint-ignore no-unused-labels
                lab37: {
                    const /**@type {number}*/ v_31 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab38: {
                        this.ket = this.c;
                        // deno-lint-ignore no-unused-labels
                        lab39: {
                            const /**@type {number}*/ v_32 = this.limit - this.c;
                            // deno-lint-ignore no-unused-labels
                            lab40: {
                                if (!this.#r_I()) break lab40;
                                if (!(this.eq_s_b("r"))) break lab40;
                                if (!this.#r_A()) break lab40;
                                if (!(this.eq_s_b("l"))) break lab40;
                                if (/**@type {boolean}*/(I_p2 > this.c)) break lab40;
                                break lab39;
                            }
                            this.c = this.limit - v_32;
                            if (!this.#r_I()) break lab38;
                            if (!(this.eq_s_b("s"))) break lab38;
                            const /**@type {number}*/ v_33 = this.limit - this.c;
                            if (!(this.in_grouping_b(g_vowel, 97, 601))) break lab38;
                            this.c = this.limit - v_33;
                            {
                                const /**@type {number}*/ v_34 = this.limit - this.c;
                                // deno-lint-ignore no-unused-labels
                                lab41: {
                                    const /**@type {number}*/ v_35 = this.limit - this.c;
                                    if (!(this.eq_s_b("\u015F\u00FCna"))) break lab41;
                                    this.c = this.limit - v_35;
                                    break lab38;
                                }
                                this.c = this.limit - v_34;
                            }
                            if (/**@type {boolean}*/(this.#I_p4 > this.c)) break lab38;
                        }
                        this.bra = this.c;
                        this.slice_del();
                        B_vowel_ending = false;
                        break lab37;
                    }
                    this.c = this.limit - v_31;
                    this.ket = this.c;
                    if (!this.#r_I()) break lab36;
                    const /**@type {number}*/ v_36 = this.limit - this.c;
                    if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab36;
                    this.c = this.limit - v_36;
                    if (!this.#r_R_one()) break lab36;
                    this.bra = this.c;
                    this.slice_del();
                    B_vowel_ending = true;
                }
            }
            this.c = this.limit - v_30;
            const /**@type {number}*/ v_37 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab42: {
                this.ket = this.c;
                if (!(this.eq_s_b("r"))) break lab42;
                if (!this.#r_A()) break lab42;
                if (!(this.eq_s_b("l"))) break lab42;
                if (/**@type {boolean}*/(I_p2 > this.c)) break lab42;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_37;
            const /**@type {number}*/ v_38 = this.limit - this.c;
            // deno-lint-ignore no-unused-labels
            lab43: {
                this.ket = this.c;
                // deno-lint-ignore no-unused-labels
                lab44: {
                    const /**@type {number}*/ v_39 = this.limit - this.c;
                    // deno-lint-ignore no-unused-labels
                    lab45: {
                        if (!this.#r_A()) break lab45;
                        break lab44;
                    }
                    this.c = this.limit - v_39;
                    if (!this.#r_I()) break lab43;
                }
                const /**@type {number}*/ v_40 = this.limit - this.c;
                if (!(this.out_grouping_b(g_vowel, 97, 601))) break lab43;
                this.c = this.limit - v_40;
                if (!this.#r_R_one()) break lab43;
                this.bra = this.c;
                this.slice_del();
                B_vowel_ending = false;
            }
            this.c = this.limit - v_38;
        }
        const /**@type {number}*/ v_41 = this.limit - this.c;
        // deno-lint-ignore no-unused-labels
        lab46: {
            if (!B_vowel_ending) break lab46;
            this.ket = this.c;
            a = this.find_among_b(a_1);
            if (a === 0) break lab46;
            this.bra = this.c;
            if (/**@type {boolean}*/(I_protect > this.c)) break lab46;
            const /**@type {number}*/ v_42 = this.limit - this.c;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab46;
            this.c--;
            if (!this.go_out_grouping_b(g_vowel, 97, 601)) break lab46;
            this.c--;
            this.c = this.limit - v_42;
            switch (a) {
                case 1: {
                    this.slice_from("q");
                    break;
                }
                case 2: {
                    const /**@type {number}*/ v_43 = this.limit - this.c;
                    if (!(this.in_grouping_b(g_soft_vowel, 105, 601))) break lab46;
                    this.c = this.limit - v_43;
                    this.slice_from("k");
                    break;
                }
            }
        }
        this.c = this.limit - v_41;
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

