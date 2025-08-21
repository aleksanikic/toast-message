import React from "react";

import Button from "../Button";

import styles from "./ToastPlayground.module.css";

import ToastShelf from "../ToastShelf/ToastShelf.js";

import {ToastContext} from '../ToastProvider/ToastProvider.js'

const VARIANT_OPTIONS = ["notice", "warning", "success", "error"];

function ToastPlayground() {
    const [variant, setVariant] = React.useState("notice");
    const [message, setMessage] = React.useState("");
    const {createToast} = React.useContext(ToastContext)
    return (
        <div className={styles.wrapper}>
            <header>
                <img alt="Cute toast mascot" src="/toast.png" />
                <h1>Toast Playground</h1>
            </header>
            <ToastShelf></ToastShelf>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    createToast(message, variant);
                    setMessage("");
                    setVariant("notice");
                }}
            >
                <div className={styles.controlsWrapper}>
                    <div className={styles.row}>
                        <label
                            htmlFor="message"
                            className={styles.label}
                            style={{ alignSelf: "baseline" }}
                        >
                            Message
                        </label>
                        <div className={styles.inputWrapper}>
                            <textarea
                                id="message"
                                className={styles.messageInput}
                                value={message}
                                onChange={(event) => {
                                    event.preventDefault();
                                    setMessage(event.target.value);
                                }}
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.label}>Variant</div>
                        <div
                            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
                        >
                            {VARIANT_OPTIONS.map((variantOption) => (
                                <label
                                    key={`variant-${variantOption}`}
                                    htmlFor={`variant-${variantOption}`}
                                >
                                    <input
                                        id={`variant-${variantOption}`}
                                        type="radio"
                                        name="variant"
                                        value={variantOption}
                                        checked={variantOption === variant}
                                        onChange={(event) => {
                                            setVariant(event.target.value);
                                        }}
                                    />
                                    {variantOption}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.label} />
                        <div
                            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
                        >
                            <Button>Pop Toast!</Button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default ToastPlayground;
