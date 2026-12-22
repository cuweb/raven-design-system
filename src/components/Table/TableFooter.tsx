import type { ColumnDefinitionType } from './Table';

interface TableFooterProps {
    columns: ColumnDefinitionType[];
    noWordBreak: boolean;
    footerText?: string;
    hasFooter: boolean;
}

const TableFooter = ({ columns, noWordBreak, footerText, hasFooter }: TableFooterProps) => {
    return (
        <tfoot className="cu-table__foot">
            {hasFooter && (
                <tr>
                    {columns.map((column, index) => {
                        const headerClasses = [
                            'cu-table__header-cell',
                            noWordBreak ? 'cu-table__header-cell--no-wrap' : undefined,
                        ]
                            .filter(Boolean)
                            .join(' ');

                        return (
                            <th scope="col" key={`footerCell-${index}`} className={headerClasses}>
                                {column.header}
                            </th>
                        );
                    })}
                </tr>
            )}
            {footerText && (
                <tr className="cu-table__foot-row">
                    <td colSpan={columns.length} className="cu-table__foot-text">
                        {footerText}
                    </td>
                </tr>
            )}
        </tfoot>
    );
};

export default TableFooter;
