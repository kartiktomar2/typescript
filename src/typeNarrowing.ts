function getChat(chai: string | number) {
    if (typeof chai === 'string') {
        return `Serving ${chai}`  // here I am narrowing the type of chat to string from string | number 
    }
    return `Chai order # ${chai}`
}

class KulhadChai {
    serve() {
        console.log("")
    }
}
class CustomChai {
    serve() {
        console.log("")
    }
}

function chai(obj: KulhadChai | CustomChai) {
    if (obj instanceof KulhadChai) {
        obj.serve()
    }

    if (obj instanceof CustomChai) {
        obj.serve()
    }
}

type ChaiOrder = {
    type: string,
    sugar: number
}

function isChaiOrder(obj: any): obj is ChaiOrder { // the line obj is ChaiOrder is written because  “If this function returns true, then treat obj as ChaiOrder from now on", therefore if this function returns true then the passed parameter to function isChaiOrder will be treated as of type ChaiOrder
    return (
        typeof obj === 'object' &&
        obj !== null &&
        typeof obj.type === 'string' &&
        typeof obj.sugar === 'number'
    )
}

function serverOrder(item: ChaiOrder | string) {
    if (isChaiOrder(item)) {
        return `your order of ${item.type} with sugar ${item.sugar}`
    }
    return `Serving custom chai ${item}`
}

type MasalaChai = { type: "masala", spiceLevel: number }
type GingerChai = { type: "ginger", amount: number }
type Elaichi = { type: "elaichi", aroma: number }

type Chai = MasalaChai | GingerChai | Elaichi;

function makeChai(order: Chai) {
    switch (order.type) {
        case 'masala':
            return `Masala Chai`
            break;
        case 'elaichi':
            return `elaichi chai `
            break
        case 'ginger':
            return 'ginger chai '
            break

    }
}

function brewChai(order: MasalaChai | GingerChai) {
    if ("spiceLevel" in order) {

    }
}

function isStringArray(arr: unknown): arr is string[] {

    return Array.isArray(arr)&& arr.every(a=>typeof a==='string')
    //  If this function returns true:
    //   → TypeScript narrows `arr` to `string[]`.

    // If this function returns false:
    //   → TypeScript does NOT narrow to `string[]`.

    //   The resulting type depends on the original type:

    //   - If `arr` was `unknown`:
    //       → remains `unknown` (no narrowing)

    //   - If `arr` was a union like `string[] | number[]`:
    //       → `string[]` is removed
    //       → resulting type becomes `number[]`

    // When the function returns false, TypeScript won’t narrow to string[] — but it also doesn’t confidently conclude “this is not a string[]” unless it has enough information.


    //   Case 1 — NOT enough information (unknown)
    // const data: unknown = something;
    // if (!isStringArray(data)) {
    //   // what is data?
    // }
    // Here TypeScript thinks:
    // Before check → could be anything
    // After false → still could be anything
    // So:
    // // data: unknown
    // Why?
    // Because:
    // “Your function said it's not a string[], but I don’t know what else it is.”
    // So it refuses to conclude anything.

    //     Case 2 — Enough information (union)
    // let data: string[] | number[];
    // if (!isStringArray(data)) {
    //   // what is data?
    // }
    // Now TypeScript thinks:
    // Before → string[] | number[]
    // false → remove string[]
    // So:
    // // data: number[]
    // Why?
    // Because:
    // “You gave me only two options. One is eliminated. So it must be the other.”

    // The key idea (this is the part you were missing)
    // TypeScript only concludes “NOT string[]” when:
    // 👉 It already knows all possible options
}
