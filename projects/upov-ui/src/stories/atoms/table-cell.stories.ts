import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { TableCellComponent } from '../../lib/atoms/table-cell.component/table-cell.component';

const meta: Meta<TableCellComponent> = {
  title: 'Atoms/Table Cell',
  component: TableCellComponent,
  decorators: [
    moduleMetadata({
      imports: [TableCellComponent],
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Cell content',
    },
    variant: {
      control: 'select',
      options: ['default', 'link', 'actions'],
      description: 'Cell style variant',
    },
  },
};

export default meta;
type Story = StoryObj<TableCellComponent>;

export const Default: Story = {
  args: { value: 'Default cell', variant: 'default' },
};

export const Link: Story = {
  args: { value: 'Clickable link', variant: 'link' },
};

export const Actions: Story = {
  args: { value: '•••', variant: 'actions' },
};

export const InTableContext: Story = {
  render: () => ({
    template: `
      <table style="border-collapse: collapse;">
        <tr>
          <upov-table-cell value="Row data" />
          <upov-table-cell value="More info" variant="link" />
          <upov-table-cell value="•••" variant="actions" />
        </tr>
      </table>
    `,
  }),
};
