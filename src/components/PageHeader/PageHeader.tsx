import React from 'react';
import './styles.scss';

export interface PageHeaderProps {
    children?: React.ReactNode;
    as?: 'h1' | 'h2' | 'h3';
    preHeader?: string;
    postHeader?: string;
    header: string;
    content?: string;
    metaData?: React.ReactNode;
    isWhite?: boolean;
    isCenter?: boolean;
    isFullWidth?: boolean;
    noUnderline?: boolean;
    pronoun?: string;
}

const headingSizes = { h1: 'primary', h2: 'xl', h3: 'lg' } as const;

export const PageHeader = ({
    children,
    as: As = 'h1',
    preHeader,
    header,
    postHeader,
    content,
    metaData,
    isWhite = false,
    isCenter = false,
    isFullWidth = false,
    noUnderline = false,
    pronoun,
}: PageHeaderProps) => {
    const size = headingSizes[As];
    const truncatedContent =
        content && content.length > 320 ? `${content.substring(0, 320)}...` : content;

    const rootClasses = [
        'cu-pageheader',
        `cu-pageheader--${size}`,
        isWhite ? 'cu-pageheader--white' : '',
        isCenter ? 'cu-pageheader--center' : '',
        isFullWidth ? 'cu-pageheader--full-width' : '',
    ]
        .filter(Boolean)
        .join(' ');

    const headingClasses = [
        'cu-pageheader__heading',
        !noUnderline ? 'cu-pageheader__heading--underline' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <header className={rootClasses}>
            <As className={headingClasses}>
                {preHeader && <span className="cu-pageheader__pre">{preHeader}</span>}
                {header}
                {pronoun && <span className="cu-pageheader__pronoun">({pronoun})</span>}
                {postHeader && <span className="cu-pageheader__post">{postHeader}</span>}
            </As>
            {metaData && <div className="cu-pageheader__meta">{metaData}</div>}
            {truncatedContent && <p>{truncatedContent}</p>}
            {children}
        </header>
    );
};
