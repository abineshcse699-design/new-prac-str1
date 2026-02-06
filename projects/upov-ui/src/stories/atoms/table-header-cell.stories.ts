import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { TableHeaderCellComponent } from '../../lib/atoms/table-header-cell.component/table-header-cell.component';

const meta: Meta<TableHeaderCellComponent> = {
  title: 'Atoms/Table Header Cell',
  component: TableHeaderCellComponent,
  decorators: [
    moduleMetadata({
      imports: [TableHeaderCellComponent],
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Header label',
    },
    sortable: {
      control: 'boolean',
      description: 'Show sort icon',
    },
  },
};

export default meta;
type Story = StoryObj<TableHeaderCellComponent>;

export const Default: Story = {
  args: { label: 'Header', sortable: false },
};

export const Sortable: Story = {
  args: { label: 'Sortable Header', sortable: true },
};

export const InTable: Story = {
  render: () => ({
    template: `
      <table>
        <thead>
          <tr>
            <upov-table-header-cell label="Name" sortable="true" />
            <upov-table-header-cell label="Status" />
          </tr>
        </thead>
      </table>
    `,
  }),
};
