import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AtomTableCellComponent } from '../../lib/atoms/atom-table-cell.component/atom-table-cell.component';

const meta: Meta<AtomTableCellComponent> = {
  title: 'Atoms/Table Cell',
  component: AtomTableCellComponent,
  decorators: [
    moduleMetadata({
      imports: [AtomTableCellComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Table cell atom that safely handles empty values.
        `,
      },
    },
  },
  argTypes: {
    value: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<AtomTableCellComponent>;

export const WithValue: Story = {
  args: {
    value: 'TEST DEN',
  },
};

export const EmptyValue: Story = {
  args: {
    value: '',
  },
};

export const InTable: Story = {
  render: () => ({
    template: `
      <table>
        <tr>
          <td style="padding:12px">
            <app-atom-table-cell value=""></app-atom-table-cell>
          </td>
        </tr>
      </table>
    `,
  }),
};
