import type { BookInCart, Book } from "@/models/Book";
import { defineStore } from "pinia";

interface CartState {
    isLoading: boolean,
    data: BookInCart[],
    error: string | null,
    totalPrice: number,
    totalBooks: number
}

export const useBookInCartStore = defineStore('cart',
    {
        state: (): CartState => ({
            isLoading: false,
            data: [],
            error: null,
            totalPrice: 0,
            totalBooks: 0
        }),
        actions: {
            setInitialData(books: BookInCart[]){
                this.data = books;
            },
            addBook(book: Book){
                const bookSelected = this.data.find(b => b.id === book.id);
                if(bookSelected){
                    bookSelected.qty++;
                }else{
                    this.data.push({...book, qty:1});
                }
                this.totalBooks++;
                this.totalPrice+=book.price;
            },
            removeBook(book: BookInCart){
                const bookSelected = this.data.find(b => b.id === book.id);

                if(!bookSelected) return;

                if(bookSelected.qty>=1){
                    bookSelected.qty--;
                    if(bookSelected.qty===0){
                        this.data = this.data.filter(b => b.id !== book.id);
                    }

                    this.totalBooks--;
                    this.totalPrice-=bookSelected.price;
                }
            },
            clearCart(){
                this.data = [];
                this.totalPrice = 0;
                this.totalBooks = 0;

            }
        },
        getters: {
            getBooks(): BookInCart[] {
                return this.data
            },
            getTotalPrice(): number {
                return this.totalPrice
            },
            getTotalBooks(): number {
                return this.totalBooks
            }
        }
    }
)